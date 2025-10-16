import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  private sharedData = new BehaviorSubject<string>('Initial Data');
  modifiedData = this.sharedData.asObservable();

  updateData(data: string) {
    this.sharedData.next(data);
  }
}
