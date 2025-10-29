import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { BarraLateralComponent } from '../Shared/Barra/barra.lateral/barra.lateral';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    BarraLateralComponent 
  ],
  templateUrl: './main-layout-component.html',
  styleUrls: ['./main-layout-component.css']
})
export class MainLayoutComponent {}