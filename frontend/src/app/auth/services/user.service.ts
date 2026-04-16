import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Profile {
  Address: string;
  City: string;
  State: string;
}

export interface User {
  user_id: number;
  username: string;
  name: string;
  email: string;
  phone: string;
  isActive: boolean;

  profile?: Profile;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

 
  getUsers(page: number, limit: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}?page=${page}&limit=${limit}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
    );
  }
}