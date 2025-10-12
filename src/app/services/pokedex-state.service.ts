import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PokedexStateService {

  private lastViewedId: number = 1;

  constructor() { }

  setLastViewedId(id: number): void {
    this.lastViewedId = id;
  }

  getLastViewedId(): number {
    return this.lastViewedId;
  }
}