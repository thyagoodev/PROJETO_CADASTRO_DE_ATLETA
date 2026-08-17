import { Routes } from '@angular/router';

import { HomeComponent } from './component/home-component/home-component.component';
import { AtletaComponent } from './component/atleta/atleta.component';
import { CorridaComponent } from './component/corrida/corrida.component';
import { ListarCorridasComponent } from './component/listar-corridas/listar-corridas.component';
import { InscricaoComponent } from './component/inscricao/inscricao.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    component: HomeComponent
  },

  {
    path: 'cadastroAtleta',
    component: AtletaComponent
  },

  {
    path: 'cadastroCorrida',
    component: CorridaComponent
  },

  {
    path: 'listarCorridas',
    component: ListarCorridasComponent
  },

  {
    path: 'inscricao',
    component: InscricaoComponent
  }

];