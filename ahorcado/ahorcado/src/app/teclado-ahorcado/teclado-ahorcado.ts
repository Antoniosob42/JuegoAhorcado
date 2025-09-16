import { Component, Input, Output, EventEmitter, signal, effect } from '@angular/core';

@Component({
  selector: 'app-teclado-ahorcado',
  standalone: true,
  imports: [],
  templateUrl: './teclado-ahorcado.html',
  styleUrl: './teclado-ahorcado.css'
})
export class Teclado {
  // Filas de letras
  filas: string[][] = [
    ['Q','W','E','R','T','Y','U','I','O','P'],
    ['A','S','D','F','G','H','J','K','L','Ñ'],
    ['Z','X','C','V','B','N','M']
  ];

  // Estado de letras pulsadas (en gris)
  letrasPresionadas = signal<Set<string>>(new Set());
   tecladoBloqueado = signal(false);
  get TecladoBloqueado() {
    return this.tecladoBloqueado();
  }
  // Input para reiniciar el juego
@Input() set juegoReiniciado(valor: number) {
  // cada vez que cambia el contador → reiniciamos
  this.letrasPresionadas.set(new Set());
  this.tecladoBloqueado.set(false);
}
 @Input() set juegoTerminado(valor: boolean) {
  this.tecladoBloqueado.set(valor); // solo setear la señal, sin crear efecto
}


  // Output: avisar al padre qué letra se pulsó
  @Output() letraSeleccionada = new EventEmitter<string>();

 letraPresionada(letra: string) {
  console.log('[Teclado] Botón pulsado:', letra);
  if (this.tecladoBloqueado()) {
    console.log('[Teclado] Teclado bloqueado, ignorando letra');
    return;
  }
  if (this.letrasPresionadas().has(letra)) {
    console.log('[Teclado] Letra ya pulsada:', letra);
    return;
  }

  const nuevas = new Set(this.letrasPresionadas());
  nuevas.add(letra);
  this.letrasPresionadas.set(nuevas);
  console.log('[Teclado] Emitiendo letraSeleccionada:', letra);
  this.letraSeleccionada.emit(letra);
}

  estaPulsada(letra: string): boolean {
    return this.letrasPresionadas().has(letra);
  }
}
