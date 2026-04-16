export declare class CreateTodoDto {
    title: string;
    description: string;
    user_id: number;
}
declare const UpdateTodoDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateTodoDto>>;
export declare class UpdateTodoDto extends UpdateTodoDto_base {
}
export {};
