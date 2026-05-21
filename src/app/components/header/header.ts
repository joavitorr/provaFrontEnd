import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  template: `
    <header>
      <h1>Cadastro de Usuário</h1>
    </header>
  `,
  styles: [`
    header {
      display: flex;
      padding-inline: 16px;
      padding-block: 8px;
      background-color: #3B82F6;
      color: white;
      align-items: center;
    }

    h1 {
      margin: 0;
      font-size: 1.4rem;
      font-weight: 600;
    }
  `]
})
export class Header {}