import {
  Controller,Post,Param,UploadedFile,UseInterceptors,Get, Delete,
} from '@nestjs/common';
import { ProfileImageService } from './profile-image.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { Express } from 'express';
import { InjectRepository } from '@nestjs/typeorm';
import { ProfileImage } from './entities/profile-image.entity';
@Controller('profile-image')
export class ProfileImageController {
  constructor(
    private readonly profileImageService: ProfileImageService,
  ) {}

  
  @Post('upload/:userId')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads/',
        filename: (req, file, cb) => {
          const filename = Date.now() + '-' + file.originalname;
          cb(null, filename);
        },
      }),
      limits: {
        fileSize: 1024 * 1024 * 5, 
      },
    }),
  )
  upload(
    @Param('userId') userId: string,
    @UploadedFile() file:any, //Express.Multer.File,
  ) {
    console.log(file);
    return this.profileImageService.saveImage(userId, file);
  }

  @Get()
  findAll() {
    return this.profileImageService.findAll();
  }


  @Get('user/:userId')
 findByUser(userId: string) {
  return this.profileImageService.findByUser(userId);

  /*@Delete(':id')
  remove(@Param('id') id: string) {
    return this.profileImageService.remove(+id);
  }*/
}
}