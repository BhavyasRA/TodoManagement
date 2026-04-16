import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { Repository } from 'typeorm';
import { Users } from './entities/user.entity';
import { JwtService } from '@nestjs/jwt';
export declare class UsersService {
    private readonly userRepo;
    private jwtService;
    constructor(userRepo: Repository<Users>, jwtService: JwtService);
    create(createUserDto: CreateUserDto): Promise<{
        success: boolean;
        message: string;
        data: Users;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    findAll(): Promise<{
        success: boolean;
        message: string;
        data: {
            records: Users[];
            total: number;
        };
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    findOne(user_id: number): Promise<{
        success: boolean;
        message: string;
        data: Users;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    update(id: number, updateUserDto: UpdateUserDto): Promise<{
        success: boolean;
        message: string;
        data: import("typeorm").UpdateResult;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    remove(id: number): Promise<{
        success: boolean;
        message: string;
        data: import("typeorm").DeleteResult;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
}
