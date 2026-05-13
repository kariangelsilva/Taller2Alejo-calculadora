import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-keypad',
  templateUrl: './keypad.html',
  styleUrl: './keypad.scss',
  standalone: false,
})
export class Keypad {
  @Output() botonPresionado = new EventEmitter<string>();

  filas = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '⌫', '='],
  ];

  tipoBoton(boton: string): string {
    if (['+', '-', '×', '÷'].includes(boton)) return 'operador';
    if (boton === '=') return 'igual';
    if (['C', '±', '%', '⌫'].includes(boton)) return 'funcion';
    if (boton === '0') return 'cero';
    return 'numero';
  }

  presionar(boton: string) {
    this.botonPresionado.emit(boton);
  }
}
