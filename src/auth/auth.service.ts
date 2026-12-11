import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
  Logger,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../database/entities/user.entity.js";
import { ConfigService } from "@nestjs/config";

export interface TokenPayload {
  sub: string;
  email: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
  ) {}

  async signup(email: string, password: string): Promise<User> {
    const enableSignups = this.configService.get<boolean>("ENABLE_SIGNUPS") ?? true;
    if (!enableSignups) {
      throw new BadRequestException("Signups are currently disabled");
    }

    const existing = await this.userRepository.findOne({ where: { email } });
    if (existing) {
      throw new BadRequestException("User with this email already exists");
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = this.userRepository.create({
      id: crypto.randomUUID(),
      email,
      password: passwordHash,
    });

    return this.userRepository.save(user);
  }

  async login(email: string, password: string): Promise<{ accessToken: string; user: User }> {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException("Invalid email or password");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException("Invalid email or password");
    }

    const accessToken = this.signToken(user.id, user.email);
    return { accessToken, user };
  }

  signToken(sub: string, email: string): string {
    const secret = this.configService.get<string>("JWT_SECRET");
    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    const expiresIn = (this.configService.get<string>("JWT_EXPIRES_IN") ?? "7d") as jwt.SignOptions["expiresIn"];

    return jwt.sign({ sub, email }, secret, { expiresIn });
  }

  verifyToken(token: string): TokenPayload {
    const secret = this.configService.get<string>("JWT_SECRET");
    if (!secret) {
      throw new Error("JWT_SECRET is not configured");
    }

    return jwt.verify(token, secret) as TokenPayload;
  }

  async validateUser(userId: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id: userId } });
  }
}
