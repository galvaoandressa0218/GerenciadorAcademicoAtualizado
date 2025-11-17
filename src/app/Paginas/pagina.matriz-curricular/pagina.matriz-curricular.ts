import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { switchMap, of, map } from 'rxjs';
// Importa o serviço e o novo DTO
import { MatrizCurricularService, MatrizCurricularCreateDTO } from '../../Services/matriz.service'; 
import { MatrizCurricular, MatrizCurricularSummary } from '../../Core/Model/matriz.model'; 
import { OrganizarMatrizComponent } from '../../Shared/Botão/botao.organizar/botao.organizar';
import { BarraCliqueComponent } from '../../Shared/Barra/barra.paginas/barra.paginas';
import { BotaoAdicionarComponent } from '../../Shared/Botão/botao.adicionar/botao.adicionar';
// Importa o novo formulário
import { FormularioAdicionarMatrizComponent } from '../../Shared/Formulario/formulario-adicionar-matriz/formulario-adicionar-matriz';

@Component({
  selector: 'app-matriz-curricular',
  standalone: true,
  imports: [
    CommonModule,
    OrganizarMatrizComponent,
    BarraCliqueComponent,
    BotaoAdicionarComponent,
    RouterLink,
    FormularioAdicionarMatrizComponent // Adicionado
  ],
  templateUrl: './pagina.matriz-curricular.html',
  styleUrls: ['./pagina.matriz-curricular.css']
})
export class MatrizCurricularComponent implements OnInit {
  private matrizService = inject(MatrizCurricularService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  // Sinais para a Visualização Detalhada
  public matriz = signal<MatrizCurricular | null>(null);
  public openSemesterIndex = signal<number | null>(null);
  public isOrganizarModalVisible = signal(false);
  
  // Sinais para a Visualização em Lista
  public matrizesList = signal<MatrizCurricularSummary[]>([]); 
  public isListView = signal(false);
  public isAddModalVisible = signal(false); // Adicionado

  // Sinais Comuns
  public isLoading = signal(true);
  public error = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap.pipe(
      map(params => {
        const idParam = params.get('id'); 
        const isCursoRoute = this.router.url.includes('/matriz-curricular/curso/');
        return { idParam, isCursoRoute };
      }),
      switchMap(({ idParam, isCursoRoute }) => {
        this.isLoading.set(true);
        this.error.set(null);
        this.matriz.set(null);      
        this.matrizesList.set([]);  

        if (idParam) {
          this.isListView.set(false);
          const id = Number(idParam);
          if (isCursoRoute) {
            return this.matrizService.getMatrizByCursoId(id); 
          } else {
            return this.matrizService.getMatrizById(id);      
          }
        } else {
          this.isListView.set(true);
          return this.matrizService.getAllMatrizes().pipe(
            map(list => {
              this.matrizesList.set(list);
              return null; 
            })
          );
        }
      })
    ).subscribe({
      next: (data: MatrizCurricular | null) => { 
        if (data) { 
          this.matriz.set(data);
        } else if (!this.isListView() && !this.error()) {
           this.error.set('Matriz não encontrada.');
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Falha ao carregar matriz(es):', err);
        this.error.set('Não foi possível carregar os dados.');
        this.isLoading.set(false);
      }
    });
  }

  // --- Métodos para a Visualização Detalhada ---
  toggleSemester(index: number): void {
    this.openSemesterIndex.update(current => (current === index ? null : index));
  }

  openOrganizarModal(): void {
    this.isOrganizarModalVisible.set(true);
  }

  closeOrganizarModal(): void {
    this.isOrganizarModalVisible.set(false);
  }

  handleSaveOrganizar(formData: any): void {
    this.matrizService.addDisciplinaToMatriz(formData).subscribe({
      next: () => {
        this.closeOrganizarModal();
        this.ngOnInit(); 
      },
      error: (err) => {
        console.error('Erro ao adicionar disciplina à matriz:', err);
        alert('Falha ao adicionar disciplina. Verifique o console.');
      }
    });
  }

  // --- MÉTODOS ADICIONADOS PARA CRIAR MATRIZ ---
  openAddModal(): void {
    this.isAddModalVisible.set(true);
  }

  closeAddModal(): void {
    this.isAddModalVisible.set(false);
  }

  handleSaveMatriz(matrizData: MatrizCurricularCreateDTO): void {
    this.matrizService.createMatriz(matrizData).subscribe({
      next: (novaMatriz) => {
        // Atualiza a lista local para não precisar recarregar a página
        this.matrizesList.update(list => [...list, {
          id: novaMatriz.id,
          nomeMatriz: novaMatriz.nomeMatriz,
          habilitacao: novaMatriz.habilitacao,
          campus: novaMatriz.campus,
          turno: novaMatriz.turno
        }]);
        this.closeAddModal();
      },
      error: (err) => {
        console.error('Erro ao criar matriz:', err);
        alert('Falha ao criar matriz. Verifique o console.');
      }
    });
  }
}