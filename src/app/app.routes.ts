import { Routes } from '@angular/router';
import { authGuard } from './Core/Guards/auth.guard';
import { adminGuard } from './Core/Guards/admin.guard';
import { LoginComponent } from './Paginas/pagina.login/pagina.login';
import { RecuperarSenhaComponent } from './Paginas/pagina.recuperar-senha/pagina.recuperar-senha';
import { MainLayoutComponent } from './main-layout-component/main-layout-component';
import { CursosComponent } from './Paginas/pagina.curso/pagina.curso';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'forgot-password', component: RecuperarSenhaComponent },
  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'cursos', pathMatch: 'full' },
      { path: 'cursos', component: CursosComponent },
      {
        path: 'professores',
        canActivate: [adminGuard],
  
        loadComponent: () => import('./Paginas/pagina.professor/pagina.professor').then(m => m.ProfessoresComponent)
      },
      {
        path: 'disciplinas',
        canActivate: [adminGuard], 
        loadComponent: () => import('./Paginas/pagina.disciplina/pagina.disciplina').then(m => m.DisciplinasComponent)
  
      },
      {
        path: 'materias-cadastradas',
        canActivate: [adminGuard], 
        loadComponent: () => import('./Paginas/pagina.materia-cadastrada/pagina.materia-cadastrada').then(m => m.MateriasCadastradasComponent)
      },
      {
        path: 'materia/:id',
        canActivate: [adminGuard], 
        loadComponent: () => import('./Paginas/pagina.detalhe-materia/pagina.detalhe-materia').then(m => m.DetalheMateriasComponent)
      },
      {
        // CORREÇÃO AQUI
        path: 'cronogramas',
        loadComponent: () => import('./Paginas/pagina.materia-cadastrada/pagina.materia-cadastrada').then(m => m.MateriasCadastradasComponent)
      },
      { 
        path: 'matrizes-curriculares', 
        canActivate: [adminGuard], 
        loadComponent: () => import('./Paginas/pagina.matriz-curricular/pagina.matriz-curricular')
                              .then(m => m.MatrizCurricularComponent)
      },
      {
        path: 'matriz-curricular/curso/:id', 
        canActivate: [adminGuard], 
        loadComponent: () => import('./Paginas/pagina.matriz-curricular/pagina.matriz-curricular')
                              .then(m => m.MatrizCurricularComponent) 
      },
       { 
        path: 'matriz-curricular/:id', 
        canActivate: [adminGuard], 
        loadComponent: () => import('./Paginas/pagina.matriz-curricular/pagina.matriz-curricular')
                              .then(m => m.MatrizCurricularComponent)
      },
      {
        path: 'referencias-bibliograficas',
        canActivate: [adminGuard], 
        loadComponent: () => import('./Paginas/pagina.referencia/pagina.referencia').then(m => m.ReferenciasBibliograficasComponent)
      }, 
    ]
  },
  { path: '**', redirectTo: 'login' }
];