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
exports.TodosService = void 0;
const common_1 = require("@nestjs/common");
const todo_entity_1 = require("./entities/todo.entity");
const typeorm_1 = require("typeorm");
const typeorm_2 = require("@nestjs/typeorm");
let TodosService = class TodosService {
    todoRepo;
    constructor(todoRepo) {
        this.todoRepo = todoRepo;
    }
    async create(data) {
        try {
            const result = await this.todoRepo.save({
                ...data,
                isActive: true,
            });
            return {
                success: true,
                message: "Todo created successfully",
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
    async findOne(id) {
        try {
            const todo = await this.todoRepo.findOneBy({ id });
            if (!todo) {
                throw new common_1.NotFoundException("Todo not found");
            }
            return {
                success: true,
                message: "Todo fetched successfully",
                data: todo,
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
    async update(id, data) {
        try {
            const result = await this.todoRepo.update(id, data);
            if (result.affected === 0) {
                throw new common_1.NotFoundException("Todo not found for update");
            }
            return {
                success: true,
                message: "Todo updated successfully",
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
    async remove(id) {
        try {
            const result = await this.todoRepo.update(+id, { isActive: false });
            if (result.affected === 0) {
                throw new common_1.NotFoundException("Todo not found for deletion");
            }
            return {
                success: true,
                message: "Todo deleted (soft) successfully",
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
                where.isActive = isActive;
            }
            if (search) {
                where.title = (0, typeorm_1.Like)(`%${search}%`);
            }
            const response = await this.todoRepo.find({
                where,
                skip,
                take: limit,
                order: { createdAt: 'DESC' },
            });
            const total = await this.todoRepo.count({ where });
            return {
                success: true,
                message: "Successfully fetched todos",
                data: {
                    records: response,
                    total,
                    limit,
                    page,
                },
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
exports.TodosService = TodosService;
exports.TodosService = TodosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(todo_entity_1.Todo)),
    __metadata("design:paramtypes", [typeorm_1.Repository])
], TodosService);
//# sourceMappingURL=todos.service.js.map