import { ProfileImageService } from './profile-image.service';
import { ProfileImage } from './entities/profile-image.entity';
export declare class ProfileImageController {
    private readonly profileImageService;
    constructor(profileImageService: ProfileImageService);
    upload(userId: string, file: any): Promise<{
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
}
