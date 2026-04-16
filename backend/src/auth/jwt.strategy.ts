import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'MY_SECRET_KEY', // ⚠️ move to env later
    });
  }

  async validate(payload: any) {
    // whatever you return here will be available in req.user
    return {
      userId: payload.sub,
      username: payload.username,
    };
  }
}