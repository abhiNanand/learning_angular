import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Profile} from './Profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Profile],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
  parentValue = 10;

  increase(){
    this.parentValue+=5;
  }
}
