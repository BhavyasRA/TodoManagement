import { PartialType } from '@nestjs/mapped-types';
export class CreateProfileDto {
    username: string;
    Address: string;
    City: string;
    State: string;
    Country: string;
    user_id: number;
    
}
export class UpdateProfileDto extends PartialType(CreateProfileDto) {}
