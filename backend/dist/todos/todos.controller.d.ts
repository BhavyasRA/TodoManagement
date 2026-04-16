import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/todo.dto';
import { UpdateTodoDto } from './dto/todo.dto';
import type { Response } from 'express';
export declare class TodosController {
    private readonly todosService;
    constructor(todosService: TodosService);
    findAll(page: number, limit: number, auth: string, isActive: boolean, search: string, res: Response<any>, customHeader?: string, userName?: string): Promise<Response<any, Record<string, any>>>;
    findOne(id: string): Promise<{
        success: boolean;
        message: string;
        data: import("./entities/todo.entity").Todo;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    update(id: string, updateTodoDto: UpdateTodoDto): Promise<{
        success: boolean;
        message: string;
        data: import("typeorm").UpdateResult;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    create(createTodoDto: CreateTodoDto): Promise<{
        success: boolean;
        message: string;
        data: {
            isActive: true;
            title: string;
            description: string;
            user_id: number;
        } & import("./entities/todo.entity").Todo;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    remove(id: string): Promise<{
        success: boolean;
        message: string;
        data: import("typeorm").UpdateResult;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
}
