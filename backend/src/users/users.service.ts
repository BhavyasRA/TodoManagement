import { Injectable, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { CreateUserDto, UpdateUserDto, LoginDto } from './dto/user.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './entities/user.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(Users)
    private readonly userRepo: Repository<Users>,
    private jwtService: JwtService,
  ) { }

  async create(createUserDto: CreateUserDto) {
    try {
      const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

      const user = this.userRepo.create({
        ...createUserDto,
        password: hashedPassword,
      });

      const savedUser = await this.userRepo.save(user);

      return {
        success: true,
        message: "User created successfully",
        data: savedUser
      };

    } catch (error:any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack
      };
    }
  }

  async findAll() {
    try {
      const records = await this.userRepo.find({
        relations: ['profile', 'todos'],
        order: { createdAt: 'DESC' },
      });

      return {
        success: true,
        message: "Successfully fetched users",
        data: {
          records,
          total: records.length
        }
      };

    }
    catch (error:any) {
  console.log("ERROR:", error);

  return {
    success: false,
    message: error.message,
    error: error.stack,
  };
}
  }

  async findOne(user_id: number) {
    try {
      const user = await this.userRepo.findOne({
        where: { user_id },
        relations: ['profile', 'todos'],
      });

      if (!user) {
        throw new NotFoundException("User not found");
      }

      return {
        success: true,
        message: "User fetched successfully",
        data: user
      };

    } catch (error:any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack
      };
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const result = await this.userRepo.update(id, updateUserDto);

      if (result.affected === 0) {
        throw new NotFoundException("User not found for update");
      }

      return {
        success: true,
        message: "User updated successfully",
        data: result
      };

    } catch (error:any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack
      };
    }
  }

  async remove(id: number) {
    try {
      const result = await this.userRepo.delete(id);

      if (result.affected === 0) {
        throw new NotFoundException("User not found for deletion");
      }

      return {
        success: true,
        message: "User deleted successfully",
        data: result
      };

    } catch (error:any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack
      };
    }
  }
}