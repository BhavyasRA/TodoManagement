import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { TodosService } from '../auth/services/todos.service';
import { CommonModule } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator, PageEvent, MatPaginatorModule } from '@angular/material/paginator';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule as MathTableModule } from '@angular/material/table';
import { MatSidenavModule } from '@angular/material/sidenav';
@Component({
  selector: 'app-todos',
  standalone: true,
  templateUrl: './todos.html',
  styleUrls: ['./todos.scss'],
  imports: [
    CommonModule,
    MatPaginatorModule,
    MatToolbarModule,
    MathTableModule,
    MatFormFieldModule,
  MatInputModule,
  MatSidenavModule
  ]
})
export class TodosComponent implements AfterViewInit {

  displayedColumns: string[] = [
    'id',
    'title',
    'description',
    'username',
    'isActive',
    'createdAt',
    'updatedAt',
    'actions'
  ];

  dataSource = new MatTableDataSource<any>([]);
  @ViewChild('drawer') drawer: any;
  selectedTodo: any = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  totalUsers = 0;
  pageSize = 5;
  pageIndex = 0;
  loading = false;
  searchText: string = '';

  constructor(private todosService: TodosService) {}

  ngAfterViewInit() {
    this.loadTodos(this.pageIndex + 1, this.pageSize);
  }

 
  loadTodos(page: number, limit: number) {
    this.todosService.getTodos(page, limit, this.searchText).subscribe({
      next: (res: any) => {

        const todos = res?.data?.data?.records ?? [];
        const total = res?.data?.data?.total ?? 0;

        this.dataSource.data = todos;
        this.totalUsers = total;
      },
      error: (err) => console.log(err)
    });
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;

    this.searchText = value.trim().toLowerCase();

    this.pageIndex = 0;
    this.loadTodos(1, this.pageSize);
  }

 
  onPageChange(event: PageEvent) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;

    this.loadTodos(this.pageIndex + 1, this.pageSize);
  }

 
  //viewTodo(todo: any) {
   // alert(`Viewing: ${todo.title}`);
 // }

viewTodo(todo: any) {
  this.loading = true;

  this.todosService.getTodoById(todo.id).subscribe({
    next: (res: any) => {
      this.selectedTodo = res?.data ?? res;
      this.drawer.open();
      this.loading = false;
    },
    error: () => {
      this.loading = false;
    }
  });
}

  editTodo(todo: any) {
    alert(`Editing: ${todo.title}`);
  }

  
  deleteTodo(id: number) {
    if (confirm('Are you sure you want to delete?')) {
      this.todosService.deleteTodo(id).subscribe({
        next: () => {
          alert('Deleted successfully');
          this.loadTodos(this.pageIndex + 1, this.pageSize);
        },
        error: (err) => console.log(err)
      });
    }
  }
}