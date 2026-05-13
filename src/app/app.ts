import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: false,
})
export class App {
  valor = '0';
  expresion = '';
  error = '';

  private primerOperando: number | null = null;
  private operador: string | null = null;
  private esperandoSegundo = false;
  private recienCalculado = false;

  onBoton(boton: string) {
    if (['+', '-', '×', '÷'].includes(boton)) {
      this.manejarOperador(boton);
    } else if (boton === '=') {
      this.calcular();
    } else if (boton === 'C') {
      this.limpiar();
    } else if (boton === '⌫') {
      this.borrar();
    } else if (boton === '±') {
      this.cambiarSigno();
    } else if (boton === '%') {
      this.porcentaje();
    } else if (boton === '.') {
      this.agregarDecimal();
    } else {
      this.ingresarDigito(boton);
    }
  }

  private ingresarDigito(digito: string) {
    this.error = '';
    if (this.recienCalculado) {
      this.valor = digito;
      this.expresion = '';
      this.primerOperando = null;
      this.operador = null;
      this.esperandoSegundo = false;
      this.recienCalculado = false;
      return;
    }
    if (this.esperandoSegundo) {
      this.valor = digito;
      this.esperandoSegundo = false;
    } else {
      this.valor = this.valor === '0' ? digito : this.valor + digito;
    }
  }

  private manejarOperador(op: string) {
    this.error = '';
    this.recienCalculado = false;
    const actual = parseFloat(this.valor);
    if (this.primerOperando !== null && this.operador && !this.esperandoSegundo) {
      this.ejecutarCalculo();
    } else {
      this.primerOperando = actual;
    }
    this.operador = op;
    this.esperandoSegundo = true;
    this.expresion = `${this.formatear(this.primerOperando!)} ${op}`;
  }

  private calcular() {
    if (this.primerOperando === null || !this.operador) return;
    const segundo = parseFloat(this.valor);
    const expr = `${this.formatear(this.primerOperando)} ${this.operador} ${this.formatear(segundo)}`;

    if (this.operador === '÷' && segundo === 0) {
      this.error = '¡No se puede dividir entre cero!';
      this.limpiar();
      return;
    }

    const resultado = this.operar(this.primerOperando, segundo, this.operador);
    const resultStr = this.formatear(resultado);
    this.expresion = `${expr} =`;
    this.valor = resultStr;
    this.primerOperando = null;
    this.operador = null;
    this.esperandoSegundo = false;
    this.recienCalculado = true;
  }

  private ejecutarCalculo() {
    if (this.primerOperando === null || !this.operador) return;
    const segundo = parseFloat(this.valor);
    if (this.operador === '÷' && segundo === 0) {
      this.error = '¡No se puede dividir entre cero!';
      this.primerOperando = 0;
      return;
    }
    const resultado = this.operar(this.primerOperando, segundo, this.operador);
    this.valor = this.formatear(resultado);
    this.primerOperando = resultado;
  }

  private operar(a: number, b: number, op: string): number {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  }

  private limpiar() {
    this.valor = '0';
    this.expresion = '';
    this.primerOperando = null;
    this.operador = null;
    this.esperandoSegundo = false;
    this.recienCalculado = false;
  }

  private borrar() {
    if (this.recienCalculado) return;
    this.error = '';
    this.valor = this.valor.length <= 1 ? '0' : this.valor.slice(0, -1);
  }

  private cambiarSigno() {
    this.valor = this.formatear(-parseFloat(this.valor));
  }

  private porcentaje() {
    this.valor = this.formatear(parseFloat(this.valor) / 100);
  }

  private agregarDecimal() {
    if (this.esperandoSegundo) { this.valor = '0.'; this.esperandoSegundo = false; return; }
    if (!this.valor.includes('.')) this.valor += '.';
  }

  private formatear(n: number): string {
    if (Number.isInteger(n) && Math.abs(n) < 1e15) return n.toString();
    return parseFloat(n.toPrecision(12)).toString();
  }
}
