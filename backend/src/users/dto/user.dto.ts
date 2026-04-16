import { PartialType } from '@nestjs/mapped-types';
export class CreateUserDto {
    name: string;
    email: string;
    username: string;
    phone: string;
    password: string;
}
export class LoginDto {
    identifier: string;
    password: string;
}
export class UpdateUserDto extends
 PartialType(CreateUserDto) {}
