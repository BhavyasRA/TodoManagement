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
exports.TodosController = void 0;
const common_1 = require("@nestjs/common");
const todos_service_1 = require("./todos.service");
const todo_dto_1 = require("./dto/todo.dto");
const todo_dto_2 = require("./dto/todo.dto");
const common_2 = require("@nestjs/common");
const common_3 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
let TodosController = class TodosController {
    todosService;
    constructor(todosService) {
        this.todosService = todosService;
    }
    async findAll(page, limit, auth, isActive, search, res, customHeader, userName) {
        const response = await this.todosService.findAll1(page, limit, auth, isActive, search);
        if (userName) {
            res.setHeader('x-user-name', userName);
        }
        return res.json({
            message: "Data fetched successfully",
            data: response,
            customHeader: customHeader,
        });
    }
    findOne(id) {
        return this.todosService.findOne(+id);
    }
    update(id, updateTodoDto) {
        return this.todosService.update(+id, updateTodoDto);
    }
    create(createTodoDto) {
        return this.todosService.create(createTodoDto);
    }
    remove(id) {
        return this.todosService.update(+id, {
            isActive: false,
        });
    }
};
exports.TodosController = TodosController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_2.Query)('page')),
    __param(1, (0, common_2.Query)('limit')),
    __param(2, (0, common_2.Headers)('authorization')),
    __param(3, (0, common_2.Query)('isActive')),
    __param(4, (0, common_2.Query)('search')),
    __param(5, (0, common_2.Res)()),
    __param(6, (0, common_2.Headers)('x-custom-header')),
    __param(7, (0, common_2.Headers)('x-user-name')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String, Boolean, String, Object, String, String]),
    __metadata("design:returntype", Promise)
], TodosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TodosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, todo_dto_2.UpdateTodoDto]),
    __metadata("design:returntype", void 0)
], TodosController.prototype, "update", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_3.UseInterceptors)((0, platform_express_1.FileInterceptor)('file')),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [todo_dto_1.CreateTodoDto]),
    __metadata("design:returntype", void 0)
], TodosController.prototype, "create", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TodosController.prototype, "remove", null);
exports.TodosController = TodosController = __decorate([
    (0, common_1.Controller)('todos'),
    __metadata("design:paramtypes", [todos_service_1.TodosService])
], TodosController);
//# sourceMappingURL=todos.controller.js.map