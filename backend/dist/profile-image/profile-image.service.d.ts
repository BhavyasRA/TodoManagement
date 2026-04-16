import { ProfileImage } from './entities/profile-image.entity';
import { Repository } from 'typeorm';
import { Users } from 'src/users/entities/user.entity';
export declare class ProfileImageService {
    private readonly profileImageRepo;
    private readonly userRepo;
    constructor(profileImageRepo: Repository<ProfileImage>, userRepo: Repository<Users>);
    saveImage(userId: string, file: Express.Multer.File): Promise<{
        success: boolean;
        message: string;
        data: ProfileImage;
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
        data: ProfileImage[];
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    findByUser(userId: string): Promise<{
        success: boolean;
        message: string;
        data: ProfileImage[];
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
        data: ProfileImage;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
}
