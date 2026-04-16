import { CreateUserDto } from '../users/dto/user.dto';
import { Repository } from 'typeorm';
import { Users } from '../users/entities/user.entity';
import { LoginDto } from '../users/dto/user.dto';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private readonly userRepo;
    private jwtService;
    constructor(userRepo: Repository<Users>, jwtService: JwtService);
    signup(data: CreateUserDto): Promise<{
        data: Users;
        success: boolean;
        message: string;
    }>;
    login(data: LoginDto): Promise<{
        data: {
            accessToken: string;
            user: {
                id: number;
                username: string;
                email: string;
                phone: string;
            };
        };
        success: boolean;
        message: string;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    verify(token: string): Promise<{
        data: {
            id: any;
            username: any;
            email: any;
        };
        success: boolean;
        message: string;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
}
