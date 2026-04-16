import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Todo {
  id: number;
  title: string;
  description: string;
  user_id: number;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TodosService {

  private apiUrl = 'http://localhost:3000/todos';

  constructor(private http: HttpClient) {}

  
  getTodos(page: number, limit: number,searchText: string): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}?page=${page}&limit=${limit}`
    );
  }

 
  updateTodo(id: number, data: any): Observable<any> {
    return this.http.patch(`${this.apiUrl}/${id}`, data);
  }

   getTodoById(id: number) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
 
  createTodo(data: any): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }

  
  deleteTodo(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}