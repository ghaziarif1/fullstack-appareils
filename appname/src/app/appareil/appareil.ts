import { Component, Input } from '@angular/core';
import { AppareilService } from '../services/appareil';

@Component({
  selector: 'app-appareil',
  standalone: false,
  templateUrl: './appareil.html',
  styleUrl: './appareil.scss',
})
export class Appareil {
  @Input() appareilName: string = '';
  @Input() appareilStatus: string = '';
  @Input() appareilIndex: number = 0;

  constructor(private appareilService: AppareilService) {}

  getStatus(): string {
    return this.appareilStatus;
  }

  onSwitch(status: string): void {
    if (status === 'Allumé') {
      this.appareilService.switchOffOne(this.appareilIndex);
      this.appareilStatus = 'Eteint';
    } else {
      this.appareilService.switchOnOne(this.appareilIndex);
      this.appareilStatus = 'Allumé';
    }
  }
}
