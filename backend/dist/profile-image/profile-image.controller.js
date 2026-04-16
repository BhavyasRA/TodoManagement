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
exports.ProfileImageController = void 0;
const common_1 = require("@nestjs/common");
const profile_image_service_1 = require("./profile-image.service");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
let ProfileImageController = class ProfileImageController {
    profileImageService;
    constructor(profileImageService) {
        this.profileImageService = profileImageService;
    }
    upload(userId, file) {
        console.log(file);
        return this.profileImageService.saveImage(userId, file);
    }
    findAll() {
        return this.profileImageService.findAll();
    }
    findByUser(userId) {
        return this.profileImageService.findByUser(userId);
    }
};
exports.ProfileImageController = ProfileImageController;
__decorate([
    (0, common_1.Post)('upload/:userId'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.diskStorage)({
            destination: './uploads/',
            filename: (req, file, cb) => {
                const filename = Date.now() + '-' + file.originalname;
                cb(null, filename);
            },
        }),
        limits: {
            fileSize: 1024 * 1024 * 5,
        },
    })),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ProfileImageController.prototype, "upload", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ProfileImageController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('user/:userId'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProfileImageController.prototype, "findByUser", null);
exports.ProfileImageController = ProfileImageController = __decorate([
    (0, common_1.Controller)('profile-image'),
    __metadata("design:paramtypes", [profile_image_service_1.ProfileImageService])
], ProfileImageController);
//# sourceMappingURL=profile-image.controller.js.map