import { Entity, Column,ManyToOne, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToMany, JoinColumn } from 'typeorm';
import { Users } from 'src/users/entities/user.entity';
@Entity({name:'todo'})
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

 @Column()
 description: string;
 @Column()
 user_id: number;

@Column({default:true})
isActive: boolean;

//@Column({default:false})
//userid: number;

//@Column({default:true})
//isInactive: boolean;
@CreateDateColumn()
createdAt: Date;

@UpdateDateColumn()
updatedAt: Date;

@ManyToOne(() => Users,(user:Users)=>user.todos)
@JoinColumn({name:'user_id'})
users: Users;
//export class Todo {}
}
