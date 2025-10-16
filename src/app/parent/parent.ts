import { Component } from '@angular/core';
import { SharedService } from '../service/shared-service';

@Component({
  selector: 'app-parent',
  standalone: false,
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {
  name: string = '';
  message: string = '';
  data: string = '';

  handle($event: string) {
    this.message = $event;
  }

  constructor(private sharedService: SharedService) {}
  sendData() {
    this.sharedService.updateData(this.data);
  }
}
