import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn,OneToOne,OneToMany } from 'typeorm';
import { Todo } from 'src/todos/entities/todo.entity';
import { Profiles } from 'src/profiles/entities/profile.entity';
import { ProfileImage } from 'src/profile-image/entities/profile-image.entity';
@Entity({name:'users'})  
export class Users {
    @PrimaryGeneratedColumn()
    user_id: number;

    @Column({nullable: false, unique: false})
    name: string;

    @Column({nullable: false, unique: false})
    email: string;

    @Column({nullable: false, unique: true})
    username: string;

    @Column({nullable: false, unique: false})
    phone: string;

    @Column({nullable: false, unique: false})
    password: string;
    
    @Column({name:'is_active', nullable: false, unique: false, default: true})
    isActive: boolean;

    @CreateDateColumn({name:'created_at'})
    createdAt: Date;

    @UpdateDateColumn({name:'updated_at'})
    updatedAt: Date;    

    @OneToOne(() => Profiles,(profile:Profiles)=>profile.user,{eager:true})
    profile: Profiles;

    @OneToMany(() => Todo,(todo:Todo)=>todo.users,{eager:true})
    todos: Todo[];
    
    @OneToOne(()=>ProfileImage,(profileImage:ProfileImage)=>profileImage.user)
    profileImage: ProfileImage[];
}

