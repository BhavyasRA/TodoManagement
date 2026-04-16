import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  
  @Post('nextjs')
  abc() {
    return 'nextjs';
  }
  @Post('nestjs')
  abc2() {
    return 'nestjs';
  }
}
