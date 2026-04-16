"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfilesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const profile_entity_1 = require("./entities/profile.entity");
let ProfilesService = class ProfilesService {
    profiles;
    constructor(profiles) {
        this.profiles = profiles;
    }
    async create(createProfileDto) {
        try {
            const result = await this.profiles.save(createProfileDto);
            return {
                success: true,
                message: "Profile created successfully",
                data: result,
            };
        }
        catch (error) {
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
        }
        catch (error) {
            console.log("ERROR:", error);
            return {
                success: false,
                message: error.message,
                error: error.stack,
            };
        }
    }
    async findOne(id) {
        try {
            const profile = await this.profiles.findOneBy({ id });
            if (!profile) {
                throw new common_1.NotFoundException("Profile not found");
            }
            return {
                success: true,
                message: "Profile fetched successfully",
                data: profile,
            };
        }
        catch (error) {
            console.log("ERROR:", error);
            return {
                success: false,
                message: error.message,
                error: error.stack,
            };
        }
    }
    async update(id, updateProfileDto) {
        try {
            const result = await this.profiles.update(id, updateProfileDto);
            if (result.affected === 0) {
                throw new common_1.NotFoundException("Profile not found for update");
            }
            return {
                success: true,
                message: "Profile updated successfully",
                data: result,
            };
        }
        catch (error) {
            console.log("ERROR:", error);
            return {
                success: false,
                message: error.message,
                error: error.stack,
            };
        }
    }
    async findAll1(page, limit, auth, isActive, search) {
        try {
            console.log("AUTH HEADER:", auth);
            page = page || 1;
            limit = limit || 2;
            const skip = (page - 1) * limit;
            const where = {};
            if (isActive !== undefined) {
                where.isactive = isActive;
            }
            if (search) {
                where.username = (0, typeorm_1.Like)(`%${search}%`);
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
        }
        catch (error) {
            console.log("ERROR:", error);
            return {
                success: false,
                message: error.message,
                error: error.stack,
            };
        }
    }
};
exports.ProfilesService = ProfilesService;
exports.ProfilesService = ProfilesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(profile_entity_1.Profiles)),
    __metadata("design:paramtypes", [typeorm_1.Repository])
], ProfilesService);
//# sourceMappingURL=profiles.service.js.map