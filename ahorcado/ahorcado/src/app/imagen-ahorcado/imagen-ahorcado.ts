import { Component, input, InputSignal, Signal, computed } from '@angular/core';

@Component({
  selector: 'app-imagen-ahorcado',
  standalone: true,
  imports: [],
  templateUrl: './imagen-ahorcado.html',
  styleUrls: ['./imagen-ahorcado.css']
})
export class ImagenAhorcado {
  public fallos: InputSignal<number> = input.required<number>();

  public urlImagen: Signal<string> = computed(() => {
    const f = this.fallos();
    if (f < 0 || f > 7) {
      return 'assets/imagenes/error.png'; // imagen de error
    }
    return `assets/imagenes/i${f}.png`; // imágenes numeradas
  });
}
