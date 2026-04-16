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
exports.ProfileImageService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const profile_image_entity_1 = require("./entities/profile-image.entity");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../users/entities/user.entity");
let ProfileImageService = class ProfileImageService {
    profileImageRepo;
    userRepo;
    constructor(profileImageRepo, userRepo) {
        this.profileImageRepo = profileImageRepo;
        this.userRepo = userRepo;
    }
    async saveImage(userId, file) {
        try {
            console.log("FILE:", file);
            if (!file) {
                throw new common_1.NotFoundException('File not found');
            }
            const user = await this.userRepo.findOne({
                where: { user_id: +userId },
            });
            if (!user) {
                throw new common_1.NotFoundException('User not found');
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
            const records = await this.profileImageRepo.find({
                relations: ['user'],
            });
            return {
                success: true,
                message: "Images fetched successfully",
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
    async findByUser(userId) {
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
    async remove(id) {
        try {
            const image = await this.profileImageRepo.findOne({
                where: { id },
            });
            if (!image) {
                throw new common_1.NotFoundException('Image not found');
            }
            const result = await this.profileImageRepo.remove(image);
            return {
                success: true,
                message: "Image deleted successfully",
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
};
exports.ProfileImageService = ProfileImageService;
exports.ProfileImageService = ProfileImageService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(profile_image_entity_1.ProfileImage)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.Users)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ProfileImageService);
//# sourceMappingURL=profile-image.service.js.map