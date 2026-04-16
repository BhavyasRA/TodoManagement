import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProfileImage } from './entities/profile-image.entity';
import { Repository } from 'typeorm';
import { Users } from 'src/users/entities/user.entity';

@Injectable()
export class ProfileImageService {
  constructor(
    @InjectRepository(ProfileImage)
    private readonly profileImageRepo: Repository<ProfileImage>,

    @InjectRepository(Users)
    private readonly userRepo: Repository<Users>,
  ) {}

  async saveImage(userId: string, file: Express.Multer.File) {
    try {
      console.log("FILE:", file);

      if (!file) {
        throw new NotFoundException('File not found');
      }

      const user = await this.userRepo.findOne({
        where: { user_id: +userId },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      const image = this.profileImageRepo.create({
        imageUrl: file.filename,
        user: user,
      });

      const result = await this.profileImageRepo.save(image);

      return {
        success: true,
        message: "Image uploaded successfully",
        data: result,
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async findAll() {
    try {
      const records = await this.profileImageRepo.find({
        relations: ['user'],
      });

      return {
        success: true,
        message: "Images fetched successfully",
        data: records,
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async findByUser(userId: string) {
    try {
      const records = await this.profileImageRepo.find({
        where: { user: { user_id: +userId } },
        relations: ['user'],
      });

      return {
        success: true,
        message: "User images fetched successfully",
        data: records,
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async remove(id: number) {
    try {
      const image = await this.profileImageRepo.findOne({
        where: { id },
      });

      if (!image) {
        throw new NotFoundException('Image not found');
      }

      const result = await this.profileImageRepo.remove(image);

      return {
        success: true,
        message: "Image deleted successfully",
        data: result,
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }
}