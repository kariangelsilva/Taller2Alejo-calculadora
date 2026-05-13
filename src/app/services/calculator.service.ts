import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CalculatorService {
  currentInput = '0';
  expression = '';
  error = '';

  private firstOperand: number | null = null;
  private operator: string | null = null;
  private waitingForSecond = false;
  private justCalculated = false;

  pressButton(value: string): void {
    if (['+', '-', '×', '÷'].includes(value)) {
      this.handleOperator(value);
    } else if (value === '=') {
      this.calculate();
    } else if (value === 'C') {
      this.clear();
    } else if (value === '⌫') {
      this.backspace();
    } else if (value === '±') {
      this.toggleSign();
    } else if (value === '%') {
      this.percent();
    } else if (value === '.') {
      this.addDecimal();
    } else {
      this.inputDigit(value);
    }
  }

  private inputDigit(digit: string): void {
    this.error = '';
    if (this.justCalculated) {
      this.currentInput = digit;
      this.expression = '';
      this.firstOperand = null;
      this.operator = null;
      this.waitingForSecond = false;
      this.justCalculated = false;
      return;
    }
    if (this.waitingForSecond) {
      this.currentInput = digit;
      this.waitingForSecond = false;
    } else {
      this.currentInput = this.currentInput === '0' ? digit : this.currentInput + digit;
    }
  }

  private handleOperator(op: string): void {
    this.error = '';
    this.justCalculated = false;
    const inputVal = parseFloat(this.currentInput);
    if (this.firstOperand !== null && this.operator && !this.waitingForSecond) {
      this.performCalc();
    } else {
      this.firstOperand = inputVal;
    }
    this.operator = op;
    this.waitingForSecond = true;
    this.expression = `${this.fmt(this.firstOperand!)} ${op}`;
  }

  private calculate(): void {
    if (this.firstOperand === null || !this.operator) return;
    const second = parseFloat(this.currentInput);
    const expr = `${this.fmt(this.firstOperand)} ${this.operator} ${this.fmt(second)}`;
    if (this.operator === '÷' && second === 0) {
      this.error = '¡No se puede dividir entre cero!';
      this.expression = '';
      this.currentInput = '0';
      this.firstOperand = null;
      this.operator = null;
      this.waitingForSecond = false;
      return;
    }
    const result = this.compute(this.firstOperand, second, this.operator);
    const resultStr = this.fmt(result);
    this.expression = `${expr} =`;
    this.currentInput = resultStr;
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecond = false;
    this.justCalculated = true;
  }

  private performCalc(): void {
    if (this.firstOperand === null || !this.operator) return;
    const second = parseFloat(this.currentInput);
    if (this.operator === '÷' && second === 0) {
      this.error = '¡No se puede dividir entre cero!';
      this.firstOperand = 0;
      return;
    }
    const result = this.compute(this.firstOperand, second, this.operator);
    this.currentInput = this.fmt(result);
    this.firstOperand = result;
  }

  private compute(a: number, b: number, op: string): number {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  }

  private clear(): void {
    this.currentInput = '0';
    this.expression = '';
    this.error = '';
    this.firstOperand = null;
    this.operator = null;
    this.waitingForSecond = false;
    this.justCalculated = false;
  }

  private backspace(): void {
    if (this.justCalculated) return;
    this.error = '';
    this.currentInput = this.currentInput.length <= 1 ? '0' : this.currentInput.slice(0, -1);
  }

  private toggleSign(): void {
    this.currentInput = this.fmt(-parseFloat(this.currentInput));
  }

  private percent(): void {
    this.currentInput = this.fmt(parseFloat(this.currentInput) / 100);
  }

  private addDecimal(): void {
    if (this.waitingForSecond) { this.currentInput = '0.'; this.waitingForSecond = false; return; }
    if (!this.currentInput.includes('.')) this.currentInput += '.';
  }

  private fmt(n: number): string {
    if (Number.isInteger(n) && Math.abs(n) < 1e15) return n.toString();
    return parseFloat(n.toPrecision(12)).toString();
  }
}
