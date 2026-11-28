import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { Tasks } from './tasks/tasks';
import { User } from './user/user';
import { Header } from './header/header';
import { Task } from './tasks/task/task';
import { AddTask } from './tasks/add-task/add-task';
import { SharedModule } from './shared/shared.module';

@NgModule({
  declarations: [App, Header, User, Tasks, Task, AddTask],
  imports: [BrowserModule, FormsModule, SharedModule],
  providers: [],
  bootstrap: [App],
})
export class AppModule { }