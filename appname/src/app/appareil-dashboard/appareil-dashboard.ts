import { Component, OnInit } from '@angular/core';
import { AppareilService } from '../services/appareil';
import { Appareil } from '../models/appareil.model';

@Component({
  selector: 'app-appareil-dashboard',
  standalone: false,
  templateUrl: './appareil-dashboard.html',
  styleUrl: './appareil-dashboard.scss',
})
export class AppareilDashboard implements OnInit {
  appareils: Appareil[] = [];
  allumeToutDisabled = true;

  constructor(private appareilService: AppareilService) {}

  ngOnInit(): void {
    // Simulate loading from service
    this.appareils = this.appareilService.getLocalAppareils();
    
    // Enable button after 4 seconds
    setTimeout(() => {
      this.allumeToutDisabled = false;
    }, 4000);

    // Fetch from backend API
    this.appareilService.getAppareils().subscribe(
      (appareils) => {
        this.appareils = appareils;
      },
      (error) => {
        console.log('Using local appareils due to API error:', error);
      }
    );
  }

  switchOnAll(): void {
    this.appareilService.switchOnAll();
    this.appareils.forEach((a) => (a.status = 'Allumé'));
    console.log('Tous les appareils allumés!');
  }

  switchOffAll(): void {
    if (confirm('Etes-vous sûr de vouloir éteindre tous vos appareils ?')) {
      this.appareilService.switchOffAll();
      this.appareils.forEach((a) => (a.status = 'Eteint'));
      console.log('Tous les appareils éteints!');
    }
  }
}
