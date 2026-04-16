import { Entity, Column, PrimaryGeneratedColumn,OneToOne, CreateDateColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { Users } from '../../users/entities/user.entity'
@Entity({name:'profile'})  
export class Profiles {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({nullable: false, unique: true})
    username: string;

    @Column({nullable: false, unique: false})
    Address: string;

    @Column({nullable: false, unique: false})
    City: string;

    @Column({nullable: false, unique: false})
    State: string;

   /* @Column({nullable: false, unique: false})
    Country: string;

    @Column({nullable: false, unique: false})
    isactive: boolean;*/

    @CreateDateColumn({name:'created_at'})
    createdAt: Date;

    @UpdateDateColumn({name:'updated_at'})
    updatedAt: Date;
    @OneToOne(() => Users,(user:Users)=>user.profile)
    @JoinColumn()
    user: Users;
}

