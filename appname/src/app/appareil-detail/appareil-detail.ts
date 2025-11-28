import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppareilService } from '../services/appareil';
import { Appareil } from '../models/appareil.model';

@Component({
  selector: 'app-appareil-detail',
  standalone: false,
  templateUrl: './appareil-detail.html',
  styleUrl: './appareil-detail.scss',
})
export class AppareilDetail implements OnInit {
  appareil: Appareil | undefined;
  id: string | null = null;

  constructor(private route: ActivatedRoute, private appareilService: AppareilService) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.appareilService.getAppareilById(this.id).subscribe(
        (appareil) => {
          this.appareil = appareil;
        },
        (error) => {
          console.log('Erreur lors de la récupération de l\'appareil:', error);
        }
      );
    }
  }
}
