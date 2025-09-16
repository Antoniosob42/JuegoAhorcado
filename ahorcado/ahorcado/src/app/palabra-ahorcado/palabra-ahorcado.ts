import { Component, Input, Output, EventEmitter, signal, effect } from '@angular/core';

// Decorador que define el componente Angular
@Component({
  selector: 'app-palabra-ahorcado',         // Nombre del selector para usar el componente
  standalone: true,                         // Permite usar el componente de forma independiente
  imports: [],                              // Importaciones necesarias (vacío aquí)
  templateUrl: './palabra-ahorcado.html',   // Ruta al archivo de plantilla HTML
  styleUrls: ['./palabra-ahorcado.css']     // Ruta al archivo de estilos CSS
})
export class PalabraAhorcado {
  // Lista de palabras posibles para el juego
  private readonly listaPalabras: string[] = [
    'ANGULAR', 'DESARROLLO', 'FRONTEND', 'COMPONENTE',
    'TYPESCRIPT', 'JAVASCRIPT', 'HTML', 'CSS',
    'PROGRAMACION', 'SEÑAL'
  ];

  // Señal que almacena la palabra actual a adivinar
  public palabra = signal<string>('');         
  // Señal que almacena el progreso del usuario (letras adivinadas y guiones bajos)
  public progreso = signal<string[]>([]);      

  // Señales internas para comunicación y control de estado
  private _letraEscrita = signal<string>('');   // Última letra escrita por el usuario
  private _nuevaPalabra = signal<number>(0);    // Controla cuándo se debe generar una nueva palabra

  private reiniciando = false;                  // Bandera para evitar efectos colaterales durante el reinicio

  // Inputs: permiten recibir datos desde el componente padre
  @Input() set letraEscrita(valor: string) {
    this._letraEscrita.set(valor);              // Actualiza la señal interna con la letra recibida
  }

  @Input() set nuevaPalabra(valor: number) {
    this._nuevaPalabra.set(valor);              // Actualiza la señal interna para reiniciar la palabra
  }

  // Outputs: permiten emitir eventos al componente padre
  @Output() letraResultado = new EventEmitter<boolean>();     // Informa si la letra fue acertada
  @Output() palabraCompletada = new EventEmitter<boolean>();  // Informa si la palabra fue completada

  constructor() {
    // Efecto: se ejecuta cada vez que cambia _nuevaPalabra, reinicia la palabra
    effect(() => {
      const _ = this._nuevaPalabra();   // Se ejecuta en cada cambio
      this.inicializarPalabra();
    });

    // Efecto: se ejecuta cada vez que cambia _letraEscrita, procesa la letra
    effect(() => {
      const letra = this._letraEscrita()?.toUpperCase();
      if (this.reiniciando) return;     // Evita procesar durante el reinicio
      if (letra && letra.length === 1) {
        this.procesarLetra(letra);      // Procesa la letra escrita
        this._letraEscrita.set('');     // Limpia la señal para la siguiente letra
      }
    });

    this.inicializarPalabra();          // Inicializa la primera palabra al crear el componente
  }

  // Genera una palabra aleatoria de la lista
  private generarPalabraAleatoria(): string {
    const indiceAleatorio = Math.floor(Math.random() * this.listaPalabras.length);
    return this.listaPalabras[indiceAleatorio];
  }

  // Inicializa el estado del juego con una nueva palabra
  private inicializarPalabra(): void {
    this.reiniciando = true;                                // Activa la bandera de reinicio
    const nueva = this.generarPalabraAleatoria();           // Obtiene una palabra aleatoria
    this.palabra.set(nueva);                                // Actualiza la señal de palabra
    this.progreso.set(Array(nueva.length).fill('_'));       // Inicializa el progreso con guiones bajos
    this._letraEscrita.set('');                             // Limpia la letra escrita
    this.palabraCompletada.emit(false);                     // Emite que la palabra no está completada

    // Libera la bandera de reinicio en el siguiente ciclo de microtareas
    queueMicrotask(() => {
      this.reiniciando = false;
    });
  }

  // Procesa la letra escrita por el usuario
  private procesarLetra(letra: string): void {
    if (this.reiniciando) return;   // No procesa si está reiniciando

    const palabra = this.palabra();                 // Obtiene la palabra actual
    const progresoActual = [...this.progreso()];    // Copia el progreso actual
    let acierto = false;                            // Bandera para saber si la letra fue acertada

    // Recorre la palabra y actualiza el progreso si la letra coincide
    for (let i = 0; i < palabra.length; i++) {
      if (palabra[i] === letra && progresoActual[i] === '_') {
        progresoActual[i] = letra;
        acierto = true;
      }
    }

    this.progreso.set(progresoActual);              // Actualiza el progreso
    this.letraResultado.emit(acierto);              // Emite si la letra fue acertada

    // Si ya no quedan guiones bajos, la palabra está completa
    if (!progresoActual.includes('_')) {
      this.palabraCompletada.emit(true);           // Emite que la palabra fue completada
    }
  }
}
