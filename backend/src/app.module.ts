import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
//import { ProfilesModule } from './profiles/profiles.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodosModule } from './todos/todos.module';
import { Todo } from './todos/entities/todo.entity';
import { UsersModule } from './users/users.module';
import * as path from 'path';
import { UsersService } from './users/users.service';
import {Users} from './users/entities/user.entity';
import { ProfilesModule } from './profiles/profiles.module';
import { Profiles } from './profiles/entities/profile.entity';
import { AuthModule } from './auth/auth.module';
import { ProfileImageModule } from './profile-image/profile-image.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '2005',
      database: 'readyassist',
     //entities:[Profiles],
      synchronize: false,
      autoLoadEntities: true,
    }),
    UsersModule,
    TodosModule,
    ProfilesModule,
    AuthModule,
    ProfileImageModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

