import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AtletaService } from '../../service/atleta-service.service';
import { Atleta } from '../../models/Atleta';

@Component({
  selector: 'app-atleta-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './atleta.component.html',
  styleUrl: './atleta.component.css'
})
export class AtletaComponent {

  nome = '';
  cpf = 0;
  sexo = '';
  peso = 0;
  altura = 0;
  cep = 0;
  ruaLogradouro = '';
  bairro = '';
  cidade = '';
  uf = '';

  constructor(private atletaService: AtletaService) {}

  exibirDados() {
    console.log(
      this.nome,
      this.cpf,
      this.sexo,
      this.peso,
      this.altura,
      this.cep,
      this.ruaLogradouro,
      this.cidade,
      this.bairro,
      this.uf
    );
  }

  limparDados() {
    this.nome = '';
    this.cpf = 0;
    this.sexo = '';
    this.peso = 0;
    this.altura = 0;
    this.cep = 0;
    this.ruaLogradouro = '';
    this.bairro = '';
    this.cidade = '';
    this.uf = '';
  }

  salvar() {

    const atleta = new Atleta();

    atleta.nome = this.nome;
    atleta.cpf = this.cpf;
    atleta.sexo = this.sexo;
    atleta.peso = this.peso;
    atleta.altura = this.altura;
    atleta.cep = this.cep;
    atleta.ruaLogradouro = this.ruaLogradouro;
    atleta.bairro = this.bairro;
    atleta.cidade = this.cidade;
    atleta.uf = this.uf;

    this.atletaService.salvarAtleta(atleta).subscribe({
      next: (resposta) => {
        console.log('Atleta cadastrado:', resposta);

        alert('Atleta cadastrado com sucesso!');

        this.limparDados();
      },

      error: (erro) => {
        console.error('Erro ao cadastrar atleta:', erro);

        alert('Erro ao cadastrar atleta.');
      }
    });
  }
}
