import { ProfilesService } from './profiles.service';
import { CreateProfileDto, UpdateProfileDto } from './dto/profile.dto';
import type { Response } from 'express';
export declare class ProfilesController {
    private readonly profilesService;
    constructor(profilesService: ProfilesService);
    create(createProfileDto: CreateProfileDto): Promise<{
        success: boolean;
        message: string;
        data: CreateProfileDto & import("./entities/profile.entity").Profiles;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    findAll(page: number, limit: number, auth: string, isActive: boolean, search: string, res: Response<any>, customHeader?: string, userName?: string): Promise<Response<any, Record<string, any>>>;
    findOne(id: string): Promise<{
        success: boolean;
        message: string;
        data: import("./entities/profile.entity").Profiles;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    update(id: string, updateProfileDto: UpdateProfileDto): Promise<{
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
}
