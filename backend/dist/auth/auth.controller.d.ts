import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/user.dto';
import { LoginDto } from '../users/dto/user.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signup(body: CreateUserDto): Promise<{
        data: import("../users/entities/user.entity").Users;
        success: boolean;
        message: string;
    }>;
    login(body: LoginDto): Promise<{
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
    verify(req: any): Promise<{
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
