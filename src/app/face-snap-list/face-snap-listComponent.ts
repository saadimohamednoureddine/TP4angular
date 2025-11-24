import { Component, OnInit } from '@angular/core';
import { FaceSnap } from '../models/face-snap.model';
import { FaceSnapComponent } from "./face-snap/face-snap";

@Component({
  selector: 'app-face-snap-list',
  templateUrl: './face-snap-list.html',
  styleUrls: ['./face-snap-list.scss'],
  imports: [FaceSnapComponent]
})
export class FaceSnapListComponent implements OnInit {
  faceSnaps!: FaceSnap[];

  ngOnInit() {
    this.faceSnaps = [

    ];
  }
}
