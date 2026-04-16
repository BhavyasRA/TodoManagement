"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProfileDto = exports.CreateProfileDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
class CreateProfileDto {
    username;
    Address;
    City;
    State;
    Country;
    user_id;
}
exports.CreateProfileDto = CreateProfileDto;
class UpdateProfileDto extends (0, mapped_types_1.PartialType)(CreateProfileDto) {
}
exports.UpdateProfileDto = UpdateProfileDto;
//# sourceMappingURL=profile.dto.js.map