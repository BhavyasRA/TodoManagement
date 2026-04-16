import { Todo } from 'src/todos/entities/todo.entity';
import { Profiles } from 'src/profiles/entities/profile.entity';
import { ProfileImage } from 'src/profile-image/entities/profile-image.entity';
export declare class Users {
    user_id: number;
    name: string;
    email: string;
    username: string;
    phone: string;
    password: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    profile: Profiles;
    todos: Todo[];
    profileImage: ProfileImage[];
}
