import { Users } from '../../users/entities/user.entity';
export declare class Profiles {
    id: number;
    username: string;
    Address: string;
    City: string;
    State: string;
    createdAt: Date;
    updatedAt: Date;
    user: Users;
}
