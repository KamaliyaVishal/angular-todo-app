import { Component } from '@angular/core';
import { DUMMY_USERS } from './user/dummy-users';

@Component({
  standalone: false,
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class  App {
  usersList = DUMMY_USERS;
  selectedUserID?: string;

  onUserSelected(userId: string) {
    this.selectedUserID = userId;
  }

  get selectedUser() {
    return this.usersList.find(user => user.id === this.selectedUserID);
  }

}
