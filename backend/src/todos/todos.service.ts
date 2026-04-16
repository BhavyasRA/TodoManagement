import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/todo.dto';
import { Todo } from './entities/todo.entity';
import { Repository, Like } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class TodosService {

  constructor(
    @InjectRepository(Todo)
    private readonly todoRepo: Repository<Todo>,
  ) { }

  async create(data: CreateTodoDto) {
    try {
      const result = await this.todoRepo.save({
        ...data,
        isActive: true,
      });

      return {
        success: true,
        message: "Todo created successfully",
        data: result,
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async findOne(id: number) {
    try {
      const todo = await this.todoRepo.findOneBy({ id });

      if (!todo) {
        throw new NotFoundException("Todo not found");
      }

      return {
        success: true,
        message: "Todo fetched successfully",
        data: todo,
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async update(id: number, data: Partial<Todo>) {
    try {
      const result = await this.todoRepo.update(id, data);

      if (result.affected === 0) {
        throw new NotFoundException("Todo not found for update");
      }

      return {
        success: true,
        message: "Todo updated successfully",
        data: result,
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async remove(id: number) {
    try {
      const result = await this.todoRepo.update(+id, { isActive: false });

      if (result.affected === 0) {
        throw new NotFoundException("Todo not found for deletion");
      }

      return {
        success: true,
        message: "Todo deleted (soft) successfully",
        data: result,
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }

  async findAll1(
    page: number,
    limit: number,
    auth: string,
    isActive: boolean,
    search: string
  ) {
    try {
      console.log("AUTH HEADER:", auth);

      page = page || 1;
      limit = limit || 2;

      const skip = (page - 1) * limit;
      const where: any = {};

      
      if (isActive !== undefined) {
        where.isActive = isActive;
      }

      if (search) {
        where.title = Like(`%${search}%`);
      }

      const response = await this.todoRepo.find({
        where,
        skip,
        take: limit,
        order: { createdAt: 'DESC' },
        
      });

      const total = await this.todoRepo.count({ where });

      return {
        success: true,
        message: "Successfully fetched todos",
        data: {
          records: response,
          total,
          limit,
          page,
        },
      };

    } catch (error: any) {
      console.log("ERROR:", error);
      return {
        success: false,
        message: error.message,
        error: error.stack,
      };
    }
  }
}