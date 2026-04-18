import { CommonModule } from '@angular/common';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

    //Instanciar a biblioteca HTTP CLIENT
    http = inject(HttpClient);

    //Variável para guardar o endereço da aplicação backend
    apiUrl = 'http://localhost:8081/api/clientes';

    //Variável para armazenar os clientes obtidos da API
    clientes = signal<any[]>([]); 

    //armazena a mensagem a ser exibida no html 
    mensagem = signal<string>('');

    //variavel para guardar o numero da pagina acessada
    pagina: number = 1;

  
    //criando o objeto para capturar o formulário
    formulario = new FormGroup({
      nome : new FormControl(''), //campo 'nome'
      email : new FormControl(''), //campo 'email'
      telefone : new FormControl(''), //campo 'telefone'
      tipo : new FormControl('') //campo 'tipo'
    });

  formEdicao = new FormGroup({
      id: new FormControl(''),
      nome : new FormControl(''), //campo 'nome'
      email : new FormControl(''), //campo 'email'
      telefone : new FormControl(''), //campo 'telefone'
      tipo : new FormControl('') //campo 'tipo'
    });

    //função reservada do Angular que será executada 
    //quando a página abrir
    ngOnInit() {
      //Chamando o serviço da API para consulta de clientes
      this.http.get(this.apiUrl + '/consultar')
        .subscribe((response) => {
            //guardar a listagem de clientes obtidos
            this.clientes.set(response as any[]);
        });
    }

    //função que irá enviar os dados capturados 
    //do formulário para a API do backend
    //essa função será chamada quando o usuário clicar 
    //no botão 'submit' do formulário
    cadastrar() {      
      //Capturar os campos do formulário
      const form = this.formulario.value;
      //Enviando os dados para a API
      this.http.post(this.apiUrl + '/criar', 
                      form, { responseType: 'text' })
        .subscribe((response) => { //capturando a resposta da API
          this.mensagem.set(response); //Exibir a mensagem obtida da API
          this.formulario.reset(); 
          this.ngOnInit();
        });
    }

    excluir(id: number){

        if(confirm('Deseja realmente excluir o cliente selecionado?')){
            this.http.delete(this.apiUrl + '/excluir/' + id, { responseType: 'text'})
                .subscribe((response) => {
                    this.mensagem.set(response);
                    this.ngOnInit();

                })
       }



    }

    obterDados( id: number){
        //fazendo uma chamada na api para consultar 1  cliente através do ID
        this.http.get(this.apiUrl + '/obter/' + id)
            .subscribe((response: any) => {

                this.formEdicao.patchValue({
                    id: response.id, 
                    nome: response.nome,
                    email: response.email, 
                    telefone: response.telefone, 
                    tipo: response.tipo


                })

            });

    }

    atualizar() {
        const id = this.formEdicao.value.id;
        this.http.put(this.apiUrl + "/atualizar/" + id, this.formEdicao.value, { responseType: 'text'} )
        .subscribe((response) => {
            this.mensagem.set(response);
            this.ngOnInit();

        })


    }

    pageChange(event: any){

        this.pagina = event;
    }



}