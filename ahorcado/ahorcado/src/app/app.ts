import { Component, signal } from '@angular/core';
import { ImagenAhorcado } from './imagen-ahorcado/imagen-ahorcado';
import { Teclado } from './teclado-ahorcado/teclado-ahorcado';
import { PalabraAhorcado } from "./palabra-ahorcado/palabra-ahorcado";

@Component({
  selector: 'app-root',
  imports: [ ImagenAhorcado, Teclado, PalabraAhorcado],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Número de fallos
  public numfallos = signal(7);

  // Letra actual pulsada por el teclado
  public letraActual = signal<string>('');

  // Señales de control
  public juegoTerminado = signal<boolean>(false);

  // Mensaje que se muestra en el <p>
  public mensajeEstado = signal<string>('Fallos: 7/7');

  // Procesa la letra seleccionada desde el teclado
public procesarLetra(letra: string) {
  if (this.juegoTerminado()) return;
  if (this.letraActual() === letra) return; // evita re-disparos
  this.letraActual.set(letra);
}
  // Recibe el resultado de la letra desde PalabraAhorcado
 
public resultadoLetra(acierto: boolean) {
  console.log('[App] resultadoLetra:', acierto);
  if (!acierto) {
    const nuevosFallos = this.numfallos() - 1;
    this.numfallos.set(nuevosFallos);
    console.log('[App] numfallos actualizados:', nuevosFallos);

    if (nuevosFallos <= 0) {
      console.log('[App] Juego perdido');
      this.juegoTerminado.set(true);
      this.mensajeEstado.set('¡Has perdido! Fin del juego.');
    } else {
      this.mensajeEstado.set(`Fallos: ${nuevosFallos}/7`);
    }
  }
}
  // Método llamado cuando la palabra se completa
 public partidaGanada(_completada: boolean) {
  if(_completada){
    console.log('[App] partidaGanada');
    this.juegoTerminado.set(true);
    this.mensajeEstado.set('¡Has completado el juego, felicidades!');
  }
}

  // Reinicia toda la partida
public reiniciarPartida = signal<number>(0);

public reiniciar() {
  this.letraActual.set('');
  this.juegoTerminado.set(false);
  this.numfallos.set(7);
  this.mensajeEstado.set('Fallos: 7/7');

  // Incrementamos el contador para que el hijo lo detecte
  this.reiniciarPartida.update(v => v + 1);
}

}
