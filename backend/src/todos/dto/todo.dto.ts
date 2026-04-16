import { PartialType } from '@nestjs/mapped-types';
export class CreateTodoDto {
    title: string;
    description: string;
    user_id: number;
   
}
export class UpdateTodoDto extends
 PartialType(CreateTodoDto) {}

