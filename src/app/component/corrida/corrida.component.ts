import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CorridaService } from '../../service/corrida-service.service';

@Component({
  selector: 'app-corrida',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './corrida.component.html',
  styleUrl: './corrida.component.css'
})
export class CorridaComponent {

  nome = '';
  data = '';
  hora = '';
  local = '';
  cidade = '';
  uf = '';
  distancia = '';

  constructor(private corridaService: CorridaService) {}

  salvar() {

    const corrida = {
      nome: this.nome,
      data: this.data,
      hora: this.hora,
      local: this.local,
      cidade: this.cidade,
      uf: this.uf,
      distancia: this.distancia
    };

    this.corridaService.adicionarCorrida(corrida);

    console.log('Corrida cadastrada:', corrida);

    this.limparDados();
  }

  limparDados() {

    this.nome = '';
    this.data = '';
    this.hora = '';
    this.local = '';
    this.cidade = '';
    this.uf = '';
    this.distancia = '';

  }

}