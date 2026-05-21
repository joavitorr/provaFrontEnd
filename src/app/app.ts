import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { CadastroUsuario } from './cadastro-usuario/cadastro-usuario';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  template: `
    <app-header />
    <main>
      <router-outlet />
    </main>
  `,
  styles: `
    main { 
      padding: 16px;
    }
  `
})
export class App {}