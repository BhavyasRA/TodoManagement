import { Entity, Column, PrimaryGeneratedColumn,OneToOne, ManyToOne } from 'typeorm';
import { Users } from 'src/users/entities/user.entity';
@Entity()   
export class ProfileImage {
   @PrimaryGeneratedColumn()
   id: number;

   @Column()
   imageUrl: string;

   @Column({default: true})   
   isActive: boolean;

   @OneToOne(()=>Users,(user)=>user.profileImage,{eager:true})
    user: Users;
}
