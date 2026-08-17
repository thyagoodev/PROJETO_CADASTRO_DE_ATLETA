import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { CorridaService } from '../../service/corrida-service.service';

@Component({
  selector: 'app-listar-corridas',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './listar-corridas.component.html',
  styleUrl: './listar-corridas.component.css'
})
export class ListarCorridasComponent {

  corridas: any[] = [];

  constructor(private corridaService: CorridaService) {}

  ngOnInit() {
    this.corridas = this.corridaService.listarCorridas();
  }

}