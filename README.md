# 🧑‍💻 Cadastro de Fornecedores — Gestão Empresarial

## Descrição

Sistema para cadastro e gerenciamento de fornecedores, permitindo cadastrar, consultar, editar e excluir fornecedores.

## Tecnologias

* Java
* Spring Boot
* MySQL
* HTML5
* CSS3
* JavaScript

## Dados do Fornecedor

| Campo            | Descrição                             |
| ---------------- | ------------------------------------- |
| ID               | Gerado automaticamente pelo sistema   |
| Razão Social     | Nome da empresa fornecedora           |
| Segmento         | TI, Limpeza, Alimentação ou Logística |
| Prazo de Entrega | Prazo acordado em dias                |
| Fornecedor Ativo | Sim ou Não                            |

## Regras de Negócio

* A Razão Social não pode ser duplicada.
* O Prazo de Entrega não pode possuir valor negativo.
* Fornecedores do segmento **Alimentação** devem possuir prazo de entrega de, no máximo, **2 dias**.
* O ID é gerado automaticamente pelo sistema.
* O segmento deve ser obrigatoriamente uma das opções: **TI, Limpeza, Alimentação ou Logística**.
* O fornecedor deve ser identificado como **Ativo** ou **Não Ativo**.

## Funcionalidades

* Cadastro de fornecedores.
* Listagem de fornecedores.
* Edição de fornecedores.
* Exclusão de fornecedores.
* Validação das regras de negócio.
* Identificação de fornecedores ativos e inativos.

## Estrutura do Projeto

```text
cadastro-fornecedores/
├── backend/
│   ├── controller/
│   ├── entity/
│   ├── repository/
│   └── service/
│
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```

## API

### Endpoints

| Método | Endpoint             | Função              |
| ------ | -------------------- | ------------------- |
| GET    | `/fornecedores`      | Lista fornecedores  |
| POST   | `/fornecedores`      | Cadastra fornecedor |
| PUT    | `/fornecedores/{id}` | Edita fornecedor    |
| DELETE | `/fornecedores/{id}` | Exclui fornecedor   |

## Validações

Exemplos de situações bloqueadas:

```text
Razão Social duplicada
→ Cadastro bloqueado.

Prazo de entrega: -1
→ Cadastro bloqueado.

Segmento: Alimentação
Prazo: 3 dias
→ Cadastro bloqueado.
```

## Objetivo

Desenvolver um sistema simples e funcional para gerenciamento de fornecedores, aplicando operações CRUD e regras de negócio relacionadas ao cadastro e prazo de entrega.
