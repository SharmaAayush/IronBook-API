import { Injectable } from "@nestjs/common";
import { AuthService } from "../auth.service.js";

@Injectable()
export class JwtStrategy {
  constructor(private readonly authService: AuthService) {}

  async validate(token: string) {
    const payload = this.authService.verifyToken(token);
    const user = await this.authService.validateUser(payload.sub);
    if (!user) {
      return null;
    }
    return { id: user.id, email: user.email };
  }
}
