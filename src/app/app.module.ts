import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { App } from './app';
import { Tasks } from './tasks/tasks';
import { User } from './user/user';
import { Header } from './header/header';

@NgModule({
  declarations: [App],
  imports: [BrowserModule, Header, User, Tasks],
  providers: [],
  bootstrap: [App],
})
export class AppModule { }