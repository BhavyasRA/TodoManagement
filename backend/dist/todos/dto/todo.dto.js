"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTodoDto = exports.CreateTodoDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
class CreateTodoDto {
    title;
    description;
    user_id;
}
exports.CreateTodoDto = CreateTodoDto;
class UpdateTodoDto extends (0, mapped_types_1.PartialType)(CreateTodoDto) {
}
exports.UpdateTodoDto = UpdateTodoDto;
//# sourceMappingURL=todo.dto.js.map