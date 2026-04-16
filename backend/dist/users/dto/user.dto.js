"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserDto = exports.LoginDto = exports.CreateUserDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
class CreateUserDto {
    name;
    email;
    username;
    phone;
    password;
}
exports.CreateUserDto = CreateUserDto;
class LoginDto {
    identifier;
    password;
}
exports.LoginDto = LoginDto;
class UpdateUserDto extends (0, mapped_types_1.PartialType)(CreateUserDto) {
}
exports.UpdateUserDto = UpdateUserDto;
//# sourceMappingURL=user.dto.js.map