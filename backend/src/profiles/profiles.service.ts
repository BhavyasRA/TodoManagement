import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProfileDto, UpdateProfileDto } from './dto/profile.dto';
import { Repository, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Profiles } from './entities/profile.entity';

@Injectable()
export class ProfilesService {

  constructor(
    @InjectRepository(Profiles)
    private readonly profiles: Repository<Profiles>,
  ) {}

  async create(createProfileDto: CreateProfileDto) {
    try {
      const result = await this.profiles.save(createProfileDto);

      return {
        success: true,
        message: "Profile created successfully",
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
      const records = await this.profiles.find();

      return {
        success: true,
        message: "Profiles fetched successfully",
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

  async findOne(id: number) {
    try {
      const profile = await this.profiles.findOneBy({ id });

      if (!profile) {
        throw new NotFoundException("Profile not found");
      }

      return {
        success: true,
        message: "Profile fetched successfully",
        data: profile,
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

  async update(id: number, updateProfileDto: UpdateProfileDto) {
    try {
      const result = await this.profiles.update(id, updateProfileDto);

      if (result.affected === 0) {
        throw new NotFoundException("Profile not found for update");
      }

      return {
        success: true,
        message: "Profile updated successfully",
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

  async findAll1(
    page: number,
    limit: number,
    auth: string,
    isActive: boolean,
    search: string
  ) {
    try {
      console.log("AUTH HEADER:", auth);

      page = page || 1;
      limit = limit || 2;

      const skip = (page - 1) * limit;
      const where: any = {};

      if (isActive !== undefined) {
        where.isactive = isActive; 
      }

      if (search) {
        where.username = Like(`%${search}%`);
      }

      const [records, total] = await this.profiles.findAndCount({
        where,
        skip,
        take: limit,
        order: { createdAt: 'DESC' },
      });

      return {
        success: true,
        message: "Successfully fetched profiles",
        data: { records, total, limit, page },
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