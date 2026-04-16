import { CreateProfileDto, UpdateProfileDto } from './dto/profile.dto';
import { Repository } from 'typeorm';
import { Profiles } from './entities/profile.entity';
export declare class ProfilesService {
    private readonly profiles;
    constructor(profiles: Repository<Profiles>);
    create(createProfileDto: CreateProfileDto): Promise<{
        success: boolean;
        message: string;
        data: CreateProfileDto & Profiles;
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
        data: Profiles[];
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    findOne(id: number): Promise<{
        success: boolean;
        message: string;
        data: Profiles;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    update(id: number, updateProfileDto: UpdateProfileDto): Promise<{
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
    findAll1(page: number, limit: number, auth: string, isActive: boolean, search: string): Promise<{
        success: boolean;
        message: string;
        data: {
            records: Profiles[];
            total: number;
            limit: number;
            page: number;
        };
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
}
