import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-display',
  templateUrl: './display.html',
  styleUrl: './display.scss',
  standalone: false,
})
export class Display {
  @Input() valor = '0';
  @Input() expresion = '';
  @Input() error = '';

  get valorMostrado(): string {
    if (this.valor.length > 12) return parseFloat(this.valor).toExponential(4);
    return this.valor;
  }
}
