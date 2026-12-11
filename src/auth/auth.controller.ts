import {
  Controller,
  Post,
  Body,
  UseGuards,
  Get,
  Req,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthService } from "./auth.service.js";
import { SignupDto } from "./dto/signup.dto.js";
import { LoginDto } from "./dto/login.dto.js";
import { AuthGuard } from "./guards/auth.guard.js";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("signup")
  async signup(@Body() dto: SignupDto) {
    const user = await this.authService.signup(dto.email, dto.password);
    return { id: user.id, email: user.email };
  }

  @Post("login")
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto.email, dto.password);
  }

  @UseGuards(AuthGuard)
  @Get("me")
  async me(@Req() req: Request & { user?: User }) {
    if (!req.user) {
      throw new UnauthorizedException();
    }
    return { id: req.user.id, email: req.user.email };
  }
}

interface User {
  id: string;
  email: string;
}
