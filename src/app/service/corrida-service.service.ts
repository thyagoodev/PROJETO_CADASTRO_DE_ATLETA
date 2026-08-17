import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CorridaService {

  corridas: any[] = [];

  constructor() {}

  adicionarCorrida(corrida: any) {
    this.corridas.push(corrida);
  }

  listarCorridas() {
    return this.corridas;
  }

}