import { Module } from '@nestjs/common';
import { ProfileImageService } from './profile-image.service';
import { ProfileImageController } from './profile-image.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileImage } from './entities/profile-image.entity';
import { Users } from 'src/users/entities/user.entity'; 
@Module({
  imports:[TypeOrmModule.forFeature([ProfileImage,Users])], 
  controllers: [ProfileImageController],
  providers: [ProfileImageService],

})
export class ProfileImageModule {}
