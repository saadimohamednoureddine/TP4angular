import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaceSnap } from '../model/face-snap.model';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-face-snap',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './face-snap.html', 
  styleUrls: ['./face-snap.scss'] 
})
export class FaceSnapComponent {
  @Input() faceSnap?: FaceSnap; 
}