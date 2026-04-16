import { CreateTodoDto } from './dto/todo.dto';
import { Todo } from './entities/todo.entity';
import { Repository } from 'typeorm';
export declare class TodosService {
    private readonly todoRepo;
    constructor(todoRepo: Repository<Todo>);
    create(data: CreateTodoDto): Promise<{
        success: boolean;
        message: string;
        data: {
            isActive: true;
            title: string;
            description: string;
            user_id: number;
        } & Todo;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    findOne(id: number): Promise<{
        success: boolean;
        message: string;
        data: Todo;
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
    update(id: number, data: Partial<Todo>): Promise<{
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
    remove(id: number): Promise<{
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
    findAll1(page: number, limit: number, auth: string, isActive: boolean, search: string): Promise<{
        success: boolean;
        message: string;
        data: {
            records: Todo[];
            total: number;
            limit: number;
            page: number;
        };
        error?: undefined;
    } | {
        success: boolean;
        message: any;
        error: any;
        data?: undefined;
    }>;
}
