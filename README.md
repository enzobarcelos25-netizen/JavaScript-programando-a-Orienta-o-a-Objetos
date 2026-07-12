# ByteBank - Orientação a Objetos com JavaScript

Projeto didático desenvolvido durante o curso **JavaScript: programando a Orientação a Objetos**, da Alura.

O código simula operações bancárias simples para praticar classes, encapsulamento, módulos ES, métodos estáticos, getters, setters e relacionamento entre objetos.

## Funcionalidades

- Cadastro de clientes com nome e CPF.
- Criação de contas por cliente e agência.
- Depósitos e saques com validação de saldo.
- Transferências entre contas.
- Contador estático de contas criadas.
- Proteção da associação de uma conta a objetos do tipo `Cliente`.

## Conceitos praticados

- Classes e construtores.
- Atributos públicos e atributos internos.
- Getters e setters.
- Encapsulamento.
- Métodos estáticos.
- Importação e exportação com ES Modules.
- Composição entre objetos.

## Como executar

Requisitos: Node.js instalado.

```bash
npm install
node index.js
```

## Estrutura

```text
.
├── Cliente.js
├── ContaCorrente.js
├── index.js
└── package.json
```

## Melhorias aplicadas

- Getter de CPF corrigido para retornar o atributo interno sem recursão.
- Transferência protegida contra depósitos inválidos quando o saldo é insuficiente.

## Autor

Enzo Barcelos  
[GitHub](https://github.com/enzobarcelos25-netizen) | [LinkedIn](https://www.linkedin.com/in/enzo-barcelos-39564a398)
