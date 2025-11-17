import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../Services/auth.service';

interface NavItem {
  icon: string; 
  label: string;
  route: string;
  adminOnly?: boolean;
}

@Component({
  selector: 'app-barralateral',
  standalone: true,
  imports: [ CommonModule, RouterLink, RouterLinkActive ],
  templateUrl: './barra.lateral.html',
  styleUrls: ['./barra.lateral.css']
})
export class BarraLateralComponent {
  private authService = inject(AuthService);
  public isAdmin = this.authService.isAdmin;

  public navItems: NavItem[] = [
    { icon: 'home', label: 'Página inicial', route: '/app/cursos' },
    { icon: 'people', label: 'Professores', route: '/app/professores' },
    { icon: 'menu_book', label: 'Disciplinas', route: '/app/disciplinas' },
    { icon: 'calendar_today', label: 'Cronogramas', route: '/app/cronogramas' },
    { icon: 'grid_view', label: 'Matrizes Curriculares', route: '/app/matrizes-curriculares' },
    { icon: 'import_contacts', label: 'Referencias bibliograficas', route: '/app/referencias-bibliograficas' }
  ];

  logout(): void {
    this.authService.logout();
  }
}