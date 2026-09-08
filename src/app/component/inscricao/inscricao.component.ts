import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { AtletaService } from '../../service/atleta-service.service';
import { CorridaService } from '../../service/corrida-service.service';

@Component({
  selector: 'app-inscricao',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './inscricao.component.html',
  styleUrl: './inscricao.component.css'
})
export class InscricaoComponent implements OnInit {

  atletas: any[] = [];
  corridas: any[] = [];

  atletaSelecionado = '';
  corridaSelecionada = '';

  // Dados do atleta selecionado
  atletaAtual: any = null;

  constructor(
    private atletaService: AtletaService,
    private corridaService: CorridaService
  ) {}

  ngOnInit() {

    this.atletaService.listarAtletas().subscribe({
      next: (dados) => {
        this.atletas = dados;
        console.log('Atletas:', this.atletas);
      },

      error: (erro) => {
        console.error('Erro ao buscar atletas:', erro);
      }
    });

    this.corridas = this.corridaService.listarCorridas();

  }

  selecionarAtleta() {

    this.atletaAtual = this.atletas.find(
      atleta => atleta.nome === this.atletaSelecionado
    );

    console.log('Atleta selecionado:', this.atletaAtual);
  }

  inscrever() {

    if (this.atletaSelecionado === '' || this.corridaSelecionada === '') {
      alert('Selecione o atleta e a corrida.');
      return;
    }

    console.log(
      'Atleta:',
      this.atletaSelecionado,
      'Peso:',
      this.atletaAtual?.peso,
      'Altura:',
      this.atletaAtual?.altura,
      'Corrida:',
      this.corridaSelecionada
    );

    alert('Inscrição realizada com sucesso!');

    this.atletaSelecionado = '';
    this.corridaSelecionada = '';
    this.atletaAtual = null;
  }

}