import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { SharedService } from '../service/shared-service';

@Component({
  selector: 'app-child',
  standalone: false,
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child implements OnInit {
  @Input() name: string = '';
  message: string = '';
  data: string = '';

  @Output() notify = new EventEmitter<string>();
  sendNotification() {
    this.notify.emit(this.message);
  }

  constructor(private sharedService: SharedService) {}

  ngOnInit(): void {
    this.sharedService.modifiedData.subscribe((data) => (this.data = data));
  }
}
