import { PartialType } from "@nestjs/mapped-types";
export class CreateProfileImageDto {
    url: string;    
    userId: string;
    
}
export class UpdateProfileImageDto extends PartialType(CreateProfileImageDto) {}
