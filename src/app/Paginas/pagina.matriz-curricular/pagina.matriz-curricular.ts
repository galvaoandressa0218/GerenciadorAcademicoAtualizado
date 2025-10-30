import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
// Adicionado RouterLink para navegação da lista para o detalhe
import { ActivatedRoute, Router, RouterLink } from '@angular/router'; 
import { switchMap, of, map } from 'rxjs';
import { MatrizCurricularService } from '../../Services/matriz.service';
// Importa ambas as interfaces
import { MatrizCurricular, MatrizCurricularSummary } from '../../Core/Model/matriz.model'; 
import { OrganizarMatrizComponent } from '../../Shared/Botão/botao.organizar/botao.organizar';
import { BarraCliqueComponent } from '../../Shared/Barra/barra.paginas/barra.paginas';
import { BotaoAdicionarComponent } from '../../Shared/Botão/botao.adicionar/botao.adicionar';

@Component({
  selector: 'app-matriz-curricular',
  standalone: true,
  imports: [
    CommonModule,
    OrganizarMatrizComponent,
    BarraCliqueComponent,
    BotaoAdicionarComponent,
    RouterLink // Adicionado RouterLink aos imports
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
  public isListView = signal(false); // Sinal para controlar qual view mostrar

  // Sinais Comuns
  public isLoading = signal(true);
  public error = signal<string | null>(null);

  ngOnInit(): void {
    this.route.paramMap.pipe(
      // Verifica se existe um parâmetro 'id' na rota
      map(params => {
        const idParam = params.get('id'); 
        const isCursoRoute = this.router.url.includes('/matriz-curricular/curso/');
        return { idParam, isCursoRoute };
      }),
      // Com base na existência do ID, decide qual serviço chamar
      switchMap(({ idParam, isCursoRoute }) => {
        this.isLoading.set(true);
        this.error.set(null);
        this.matriz.set(null);      // Reseta a view de detalhe
        this.matrizesList.set([]);  // Reseta a view de lista

        if (idParam) {
          // MODO DETALHE: Se tem ID, carrega os detalhes
          this.isListView.set(false);
          const id = Number(idParam);
          if (isCursoRoute) {
            return this.matrizService.getMatrizByCursoId(id); // Busca por ID do curso
          } else {
            return this.matrizService.getMatrizById(id);      // Busca por ID da matriz
          }
        } else {
          // MODO LISTA: Se não tem ID, carrega todas as matrizes
          this.isListView.set(true);
          // Chama getAllMatrizes e mapeia para Observable<null> para satisfazer o switchMap
          // A lista é armazenada no sinal 'matrizesList'
          return this.matrizService.getAllMatrizes().pipe(
            map(list => {
              this.matrizesList.set(list);
              return null; // Retorna null para a stream principal (que espera MatrizCurricular)
            })
          );
        }
      })
    ).subscribe({
      next: (data: MatrizCurricular | null) => { 
        // Se 'data' não for nulo, estamos na view de detalhe
        if (data) { 
          this.matriz.set(data);
        } else if (!this.isListView() && !this.error()) {
           // Só mostra erro "não encontrada" se estávamos esperando detalhes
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
        // Recarrega os dados (seja lista ou detalhe) baseado na rota atual
        this.ngOnInit(); 
      },
      error: (err) => {
        console.error('Erro ao adicionar disciplina à matriz:', err);
        alert('Falha ao adicionar disciplina. Verifique o console.');
      }
    });
  }
}