import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtletaService } from '../../service/atleta-service.service';

@Component({
  selector: 'app-atleta-component',
  imports: [FormsModule],
  templateUrl: './atleta-component.html',
  styleUrl: './atleta-component.css'
})
export class AtletaComponent {
  //DECLARANDO ATRINUTOS
  nome = ''
  cpf: = 0
  sexo = ''
  cep = 0
  ruaLogradouro = ''
  bairro = ''
  cidade = ''
}

//DECLARAÇÃO  DO CONSTRUTOR
constructor(private AtletaService: AtletaService)

//DECLARAÇÃO DE FUNÇÕES
exibirDados() {
    console.log(this.nome, this.cep,
    this.sexo, this.cidade,
    this.bairro, this.cidade, this.uf)
  }

  this.limparDados() 
{

limparDados() {
  this.nome = ''
  this.nome = ''
  this.cpf = 0
  this.sexo = ''
  this.cep = 0
  this.rualogradouro = ''
  this.bairro = ''
  this.cidade = ''
  this.uf = ''
 }

 salvar(){
  const atleta = new Atleta()
  atleta.nome = this.nome
  atleta.cpf = this.cpf
  atleta.sexo = this.sexo
  atleta.cep = this.cep
  atleta.rualogradouro = this.rualogradouro
  atleta.bairro = this.bairro
  atleta.cidade = this.cidade
  atleta.uf = this.uf

  this.atletaService.adicionarAtleta(atleta)

  this.limparDados()

  this.atletaService.listarAtletas()
 }

}