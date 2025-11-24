import { Component } from "@angular/core";
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
@Component({
  selector : 'app-header',
  standalone : true,
  imports: [MatToolbarModule, MatIconModule],
  template: `
    <mat-toolbar color="primary">
      <mat-icon>menu</mat-icon>
      <span>Header</span>
    </mat-toolbar>
  `,
  styles: [`
    :host { display: block; }
    mat-toolbar { position: sticky; top: 0; z-index: 2; }
  `]
})
export class HeaderComponent{}
