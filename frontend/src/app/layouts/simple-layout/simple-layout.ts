import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-simple-layout',
  standalone: true,
  templateUrl: './simple-layout.html',
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule
  ]
})
export class SimpleLayoutComponent {}