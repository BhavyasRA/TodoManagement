import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { CommonModule } from '@angular/common';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
@Component({
  selector: 'app-users',
  standalone: true,
  templateUrl: './users.html',
  styleUrls: ['./users.scss'],
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatToolbarModule
  ]
})
export class UsersComponent implements AfterViewInit {

  displayedColumns: string[] = [
    'id','name','email','username','phone',
    'address','city','state','isActive','createdAt',
  ];

  dataSource = new MatTableDataSource<any>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  totalUsers = 0;
  pageSize = 10;
  pageIndex = 0;

  constructor(private usersService: UserService) {}

  ngAfterViewInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.usersService.getUsers(this.pageIndex + 1, this.pageSize)
      .subscribe({
        next: (res: any) => {

          console.log("RESPONSE:", res);
          
          this.dataSource.data = res.data.records;

          
          this.totalUsers = res.data.total || 0 || [];

          this.dataSource.paginator = this.paginator;
        },
        error: (err: any) => {
          console.log("ERROR:", err);
        }
      });
  }

  
  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadUsers();
  }
}