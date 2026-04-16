import { Injectable } from '@nestjs/common';
import { CreateUserDto } from '../users/dto/user.dto';
import { UpdateUserDto } from '../users/dto/user.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from '../users/entities/user.entity';
import * as bcrypt from 'bcrypt';
import { LoginDto } from '../users/dto/user.dto';
import { UnauthorizedException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly userRepo: Repository<Users>,
    private jwtService: JwtService,
  ) { }

  async signup(data: CreateUserDto) {
    try {
      const hashedPassword = await bcrypt.hash(data.password, 10);

      const user = this.userRepo.create({
        ...data,
        password: hashedPassword,
      });

      const savedUser = await this.userRepo.save(user);

      return {
        data: savedUser,
        success: true,
        message: "User registered successfully",
      };

    }
    catch (error) {
      console.log("ERROR:", error);
      throw new Error("Error creating signup");
    }
  }

  async login(data: LoginDto) {
    try {
      const user = await this.userRepo.findOne({
        where: [
          { email: data.identifier },
          { username: data.identifier },
          { phone: data.identifier },
        ],
      });

      if (!user) throw new NotFoundException('User not found');
      console.log("IDENTIFIER:", data.identifier);
      console.log("INPUT PASSWORD:", data.password);
      console.log("USER FROM DB:", user);
      console.log("HASHED PASSWORD:", user?.password);

      const isMatch = await bcrypt.compare(data.password, user.password);
      console.log("MATCH RESULT:", isMatch);
      if (!isMatch) throw new UnauthorizedException('Invalid credentials');

      const payload = {
        id: user.user_id,
        username: user.username,
        email: user.email,
      };

      const token = this.jwtService.sign(payload);

      return {
        data: {
          accessToken: token,
          user: {
            id: user.user_id,
            username: user.username,
            email: user.email,
            phone: user.phone,
          },
        },
        success: true,
        message: "Login successful",
      };
    }
    catch (error: any) {
      console.log("ERROR:", error);
      //throw new Error("Error creating login");
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async verify(token: string) {
    try {
      const payload = this.jwtService.verify(token.split(' ')[1]);

      return {
        data: {
          id: payload.id,
          username: payload.username,
          email: payload.email,
        },
        success: true,
        message: "Token verified successfully",
      };
    }
    catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }
}