"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
const user_entity_1 = require("../users/entities/user.entity");
const bcrypt = __importStar(require("bcrypt"));
const common_2 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
let AuthService = class AuthService {
    userRepo;
    jwtService;
    constructor(userRepo, jwtService) {
        this.userRepo = userRepo;
        this.jwtService = jwtService;
    }
    async signup(data) {
        try {
            const hashedPassword = await bcrypt.hash(data.password, 10);
            const user = this.userRepo.create({
                ...data,
                password: hashedPassword,
            });
            const savedUser = await this.userRepo.save(user);
            return {
                data: savedUser,
                success: true,
                message: "User registered successfully",
            };
        }
        catch (error) {
            console.log("ERROR:", error);
            throw new Error("Error creating signup");
        }
    }
    async login(data) {
        try {
            const user = await this.userRepo.findOne({
                where: [
                    { email: data.identifier },
                    { username: data.identifier },
                    { phone: data.identifier },
                ],
            });
            if (!user)
                throw new common_2.NotFoundException('User not found');
            console.log("IDENTIFIER:", data.identifier);
            console.log("INPUT PASSWORD:", data.password);
            console.log("USER FROM DB:", user);
            console.log("HASHED PASSWORD:", user?.password);
            const isMatch = await bcrypt.compare(data.password, user.password);
            console.log("MATCH RESULT:", isMatch);
            if (!isMatch)
                throw new common_2.UnauthorizedException('Invalid credentials');
            const payload = {
                id: user.user_id,
                username: user.username,
                email: user.email,
            };
            const token = this.jwtService.sign(payload);
            return {
                data: {
                    accessToken: token,
                    user: {
                        id: user.user_id,
                        username: user.username,
                        email: user.email,
                        phone: user.phone,
                    },
                },
                success: true,
                message: "Login successful",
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
    async verify(token) {
        try {
            const payload = this.jwtService.verify(token.split(' ')[1]);
            return {
                data: {
                    id: payload.id,
                    username: payload.username,
                    email: payload.email,
                },
                success: true,
                message: "Token verified successfully",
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
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(user_entity_1.Users)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map