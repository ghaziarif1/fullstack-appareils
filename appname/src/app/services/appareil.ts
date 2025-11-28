import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Appareil } from '../models/appareil.model';

@Injectable({
  providedIn: 'root',
})
export class AppareilService {
  apiUrl = 'http://localhost:3001/api/appareils/';
  
  private appareilList: Appareil[] = [
    { name: 'Machine à laver', status: 'Eteint' },
    { name: 'Tv', status: 'Allumé' },
    { name: 'Climatiseur', status: 'Eteint' },
    { name: 'PC', status: 'Allumé' },
    { name: 'Micro onde', status: 'Eteint' },
    { name: 'Four', status: 'Allumé' },
    { name: 'Aspirateur', status: 'Eteint' },
  ];

  constructor(private http: HttpClient) {}

  getAppareils(): Observable<Appareil[]> {
    return this.http.get<Appareil[]>(this.apiUrl);
  }

  getAppareilById(id: string): Observable<Appareil> {
    return this.http.get<Appareil>(this.apiUrl + id);
  }

  switchOnAll(): void {
    this.appareilList.forEach((appareil) => {
      appareil.status = 'Allumé';
    });
  }

  switchOffAll(): void {
    this.appareilList.forEach((appareil) => {
      appareil.status = 'Eteint';
    });
  }

  switchOnOne(index: number): void {
    if (index >= 0 && index < this.appareilList.length) {
      this.appareilList[index].status = 'Allumé';
    }
  }

  switchOffOne(index: number): void {
    if (index >= 0 && index < this.appareilList.length) {
      this.appareilList[index].status = 'Eteint';
    }
  }

  createAppareil(appareil: Appareil): Observable<any> {
    return this.http.post(this.apiUrl, appareil);
  }

  updateAppareil(id: string, appareil: Appareil): Observable<any> {
    return this.http.put(this.apiUrl + id, appareil);
  }

  deleteAppareil(id: string): Observable<any> {
    return this.http.delete(this.apiUrl + id);
  }

  getLocalAppareils(): Appareil[] {
    return this.appareilList;
  }
}
