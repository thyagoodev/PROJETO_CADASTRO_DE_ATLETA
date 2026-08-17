import { Injectable } from '@angular/core';
import { Atleta } from '../models/Atleta';

@Injectable({
  providedIn: 'root'
})
export class AtletaService {

  private atletas: Atleta[] = [];

  adicionarAtleta(atleta: Atleta) {

    atleta.id = this.atletas.length + 1;

    this.atletas.push(atleta);
  }

  listarAtletas() {

    console.table(this.atletas);

    return this.atletas;
  }

  removerElemento(idAtleta: number) {

    this.atletas = this.atletas.filter(
      elem => elem.id !== idAtleta
    );
  }

  removerElemento2(atleta: Atleta) {

    const posArray = this.atletas.findIndex(
      elem => elem.id === atleta.id
    );

    if (posArray !== -1) {
      this.atletas.splice(posArray, 1);
    }
  }

  alterarElemento(atleta: Atleta) {

    const posArray = this.atletas.findIndex(
      elem => elem.id === atleta.id
    );

    if (posArray !== -1) {
      this.atletas[posArray] = atleta;
    }
  }
}