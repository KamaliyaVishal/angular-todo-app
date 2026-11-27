import { Component, computed, EventEmitter, Input, input, Output } from '@angular/core';
import { type UserType } from './user.model';
import { Card } from '../shared/card/card';

@Component({
  imports: [Card],
  selector: 'app-user',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {

  @Input({ required: true }) user!: UserType;
  @Input({ required: true }) selected!: boolean;
  @Output() selectUser = new EventEmitter();

  // Using the new input decorator, alternative to @Input decorator
  // avatar = input.required<string>();
  // name = input.required<string>();

  // imagePath = computed(() => `users/${this.avatar()}`);

  get imagePath() {
    return `users/${this.user.avatar}`;
  }

  selectdUser(userId: string) {
    this.selectUser.emit(userId);
  }

}

