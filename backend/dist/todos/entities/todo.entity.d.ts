import { Users } from 'src/users/entities/user.entity';
export declare class Todo {
    id: number;
    title: string;
    description: string;
    user_id: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    users: Users;
}
