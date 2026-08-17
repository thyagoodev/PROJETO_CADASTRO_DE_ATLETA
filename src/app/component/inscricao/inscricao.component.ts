import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { AtletaService } from '../../service/atleta-service.service';
import { CorridaService } from '../../service/corrida-service.service';

@Component({
  selector: 'app-inscricao',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './inscricao.component.html',
  styleUrl: './inscricao.component.css'
})
export class InscricaoComponent implements OnInit {

  atletas: any[] = [];
  corridas: any[] = [];

  atletaSelecionado = '';
  corridaSelecionada = '';

  constructor(
    private atletaService: AtletaService,
    private corridaService: CorridaService
  ) {}

  ngOnInit() {

    this.atletas = this.atletaService.listarAtletas();

    this.corridas = this.corridaService.listarCorridas();

  }

  inscrever() {

    if (this.atletaSelecionado === '' || this.corridaSelecionada === '') {
      alert('Selecione o atleta e a corrida.');
      return;
    }

    console.log(
      'Atleta:',
      this.atletaSelecionado,
      'Corrida:',
      this.corridaSelecionada
    );

    alert('Inscrição realizada com sucesso!');

    this.atletaSelecionado = '';
    this.corridaSelecionada = '';
  }

}