import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto, UpdateProfileDto } from './dto/profile.dto';
import { Query, Headers, Res } from '@nestjs/common';
import type { Response } from 'express';
@Controller('profiles')
export class ProfilesController {
  constructor(
    private readonly profilesService: ProfilesService) {}

  @Post()
  create(@Body() createProfileDto: CreateProfileDto) {
    return this.profilesService.create(createProfileDto);
  }

 /* @Get()
  findAll() {
    return this.profilesService.findAll();
  }*/

  @Get()
 async findAll(
    @Query('page') page: number,
    @Query('limit') limit: number,
    @Headers('authorization') auth: string,
    @Query('isActive') isActive: boolean,
    @Query('search') search: string,
    @Res() res: Response<any>,
    @Headers('x-custom-header') customHeader?: string,
    @Headers('x-user-name') userName?: string,
 ){
  const result= await this.profilesService.findAll1(page,limit,auth,isActive,search);

  return res.json({
    message: "Data fetched successfully",
    data: result,
    customHeader: customHeader,
  });


}

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.profilesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string,
   @Body() updateProfileDto: UpdateProfileDto) {
    return this.profilesService.update(+id, updateProfileDto);
  }

 /* @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profilesService.update(+id, { isactive: false });
}*/
}
