import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-firebase',
  standalone: false,
  templateUrl: './firebase.html',
  styleUrl: './firebase.css',
})
export class Firebase {
        public dataFirebase: any;

  private httpClient = inject(HttpClient);
  constructor() {}

  ngOnInit() {
    this.getFirebaseData();

  }

  getFirebaseData() {
    this.httpClient.get('https://practica9-def77-default-rtdb.firebaseio.com/users/Tienda/Tienda/Tienda/Tienda/Tienda.json')
      .subscribe(data => {
        console.log(data);
        this.dataFirebase = data;
      });

}
}
