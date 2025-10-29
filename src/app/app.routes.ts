import { Routes } from '@angular/router';
import { authGuard } from './Core/Guards/auth.guard';
import { adminGuard } from './Core/Guards/admin.guard';
import { LoginComponent } from './Paginas/pagina.login/pagina.login';
import { RecuperarSenhaComponent } from './Paginas/pagina.recuperar-senha/pagina.recuperar-senha';
import { MainLayoutComponent } from './main-layout-component/main-layout-component';
import { CursosComponent } from './Paginas/pagina.curso/pagina.curso';
export const routes: Routes = [
  { path: '', redirectTo: 'app', pathMatch: 'full' }, // <--- CORREÇÃO: Redireciona para /app
  { path: 'login', component: LoginComponent },
  { path: 'forgot-password', component: RecuperarSenhaComponent },
  {
    path: 'app',
    component: MainLayoutComponent,
    // canActivate: [authGuard], // <--- REMOVIDA TEMPORARIAMENTE
    children: [
      { path: '', redirectTo: 'cursos', pathMatch: 'full' },
      { path: 'cursos', component: CursosComponent },
      {
        path: 'professores',
        canActivate: [adminGuard], // Mantemos o adminGuard, pois é uma regra interna.
        loadComponent: () => import('./Paginas/pagina.professor/pagina.professor').then(m => m.ProfessoresComponent)
      },
      {
        path: 'disciplinas',
        loadComponent: () => import('./Paginas/pagina.disciplina/pagina.disciplina').then(m => m.DisciplinasComponent)
      },
      {
        path: 'materia/:id',
        loadComponent: () => import('./Paginas/pagina.detalhe-materia/pagina.detalhe-materia').then(m => m.DetalheMateriasComponent)
      },
      {
        path: 'cronogramas',
        loadComponent: () => import('./Paginas/pagina.curso/pagina.curso').then(m => m.CursosComponent)
      },
      {
        path: 
'matrizes-curriculares', 
        loadComponent: () => import('./Paginas/pagina.matriz-curricular/pagina.matriz-curricular')
                              .then(m => m.MatrizCurricularComponent)
      },
      {
        path: 'matriz-curricular/curso/:id',
        loadComponent: () => import('./Paginas/pagina.matriz-curricular/pagina.matriz-curricular')
                              .then(m => m.MatrizCurricularComponent)
      },
      {
        path: 'referencias-bibliograficas',
        loadComponent: () => import('./Paginas/pagina.referencia/pagina.referencia').then(m => m.ReferenciasBibliograficasComponent)
      },
    ]
  },
  { path: '**', redirectTo: 'login' }
];
