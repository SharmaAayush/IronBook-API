import {
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthService } from "../auth.service.js";

@Injectable()
export class AuthGuard {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedException("Missing or invalid authorization header");
    }

    const token = authHeader.substring(7);
    const payload = this.authService.verifyToken(token);
    const user = await this.authService.validateUser(payload.sub);

    if (!user) {
      throw new UnauthorizedException("User not found");
    }

    request.user = { id: user.id, email: user.email };
    return true;
  }
}
