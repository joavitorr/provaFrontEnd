import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { NgIf } from '@angular/common';
import { StepperModule } from 'primeng/stepper';
import { CepService } from '../services/CepService';
import { DialogModule } from 'primeng/dialog';

export function apenasTexto(control: AbstractControl) : ValidationErrors | null {
  const valor = control.value;
  const regex = /^[a-zA-ZÀ-ú ]+$/;
  return regex.test(valor) ? null : { apenasTexto: true };
}

export function apenasNumeros(control: AbstractControl) : ValidationErrors | null {
  const valor = control.value;
  const regex = /^[0-9]+$/;
  return regex.test(valor) ? null : { apenasNumeros: true};
}

@Component({
  selector: 'app-cadastro-usuario',
  imports: [ReactiveFormsModule, NgIf, StepperModule, DialogModule],
  templateUrl: './cadastro-usuario.html',
  styleUrl: './cadastro-usuario.css',
})

export class CadastroUsuario implements OnInit{
  step1!: FormGroup;
  step2!: FormGroup;
  mostrarDialog = false;
  
  constructor(private fb: FormBuilder, private cepService: CepService){}

  ngOnInit(): void {
    this.setupForm();
  }

  setupForm():void{
    this.step1 = this.fb.group({
      name:['', [Validators.required, apenasTexto, Validators.minLength(3)]],
      lastname:['', [Validators.required, apenasTexto]],
      gender:['', [Validators.required]]
    })

    this.step2 = this.fb.group({
      cep: ['', [Validators.required, Validators.pattern('^[0-9]{8}$')]],
      estado: [''],
      rua: [''],
      bairro: [''],
      numero: ['', [Validators.required, apenasNumeros]],
      complemento: ['']
    })
  }

  proximaAba(activateCallback: Function): void {
    if (this.step1.valid) {
      activateCallback(2);
    } else {
      this.step1.markAllAsTouched();
    }
  }

  onSubmit(): void {
    if (this.step2.valid) {
      this.mostrarDialog = true;
    } else {
      this.step2.markAllAsTouched();
    }
  }

  buscarCep(): void {
    const cep = this.step2.get('cep')?.value?.replace(/\D/g, '')

    if (cep?.length == 8) {
      this.cepService.buscarCep(cep).subscribe({
        next: (dados) => {
          if (dados.erro) {
            alert('CEP não encontrado!');
            return;
          }
          this.step2.patchValue({
            estado: dados.uf,
            rua: dados.logradouro,
            bairro: dados.bairro
          })
        },
        error: () => alert('Erro ao buscar CEP!')
      })
    }
  }
}
