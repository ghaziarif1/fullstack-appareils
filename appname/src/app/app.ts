import { Component } from '@angular/core';
import { AppareilService } from './services/appareil';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  title = 'DeviceManager';

  constructor(private appareilService: AppareilService) {}
}
