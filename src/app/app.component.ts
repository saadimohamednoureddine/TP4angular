import { Component, OnInit } from '@angular/core';
import { FaceSnap } from './models/face-snap.model';
import { FaceSnapComponent } from "./face-snap-list/face-snap/face-snap";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [FaceSnapComponent]
})
export class AppComponent implements OnInit {

  faceSnaps!: FaceSnap[];

  ngOnInit() {
    this.faceSnaps = [
      new FaceSnap(
        'Montagne enneigée',
        'Une montagne sous la neige',
        'https://picsum.photos/id/1003/400/200',
        new Date(),
        120
      ),
      new FaceSnap(
        'Forêt verte',
        'Un paysage calme et naturel',
        'https://picsum.photos/id/1011/400/200',
        new Date(),
        80
      ),
      new FaceSnap(
        'Désert du Sahara',
        'Chaleur et beauté dorée du désert',
        'https://picsum.photos/id/1002/400/200',
        new Date(),
        230
      )
    ];
  }
}
