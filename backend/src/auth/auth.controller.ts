import { Controller, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/user.dto';
import { UpdateUserDto } from '../users/dto/user.dto';
import { LoginDto } from '../users/dto/user.dto';
import { Body, Post, Get } from '@nestjs/common'; 

@Controller('auth')
export class AuthController {
     constructor(private readonly authService: AuthService) {}

  @Post('signup')
  signup(@Body() body: CreateUserDto) {
    return this.authService.signup(body);
  }

  @Post('login')
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }
  
  @Get('verify')
  verify(@Req() req) {
    const token = req.headers['authorization'];    
    return this.authService.verify(token);
  }
}
