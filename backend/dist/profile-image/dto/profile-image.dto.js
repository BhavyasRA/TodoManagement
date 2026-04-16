"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateProfileImageDto = exports.CreateProfileImageDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
class CreateProfileImageDto {
    url;
    userId;
}
exports.CreateProfileImageDto = CreateProfileImageDto;
class UpdateProfileImageDto extends (0, mapped_types_1.PartialType)(CreateProfileImageDto) {
}
exports.UpdateProfileImageDto = UpdateProfileImageDto;
//# sourceMappingURL=profile-image.dto.js.map