# Projeto referente a atividade de Pós-Graduação em Automação de Testes
Módulo 03 - Programação para automação de testes - Aula 6

Este projeto foi desenvolvido em JavaScript, utilizando Mocha para testes automatizados e Mochawesome para geração de relatórios.

## Objetivo
Criar um vetor de usuários e uma função de autenticação que retorne diferentes cenários de login de acordo com as credenciais inseridas, além de criar testes unitários dessa função utilizando o Mocha, garantindo que o sistema funcione corretamente nos seguintes cenários:
- Login realizado com sucesso;
- Senha incorreta;
- Conta expirada;
- Usuário inexistente.

## Tecnologias Utilizadas

- JavaScript (ES Modules) - Sintaxe de módulos JavaScript usando import e export
- Node.js - Ambiente de execução JavaScript no lado servidor
- Mocha - Framework de testes em Javascript para testes unitários e de integração. 
- Mochawesome - Reporter para Mocha que formata resultados de testes e gera relatórios em HTML e JSON.

## Regras de Negócio

A função `signIn()` recebe:
```js
signIn(providedEmail, providedPassword)
```

E retorna ou lança mensagens de erros conforme o cenário:

### Sucesso
Retorna:
> Login Realizado com sucesso

### Senha inválida
Lança erro:
> Email ou senha inválidos

### Conta expirada
Retorna:
> Conta expirada

### Usuário inexistente
Lança erro:
> Usuário com as credenciais inseridas não existe.

## Instalação

Clone o projeto:
```bash
git clone <url-do-repositorio>
```

Entre na pasta:
```bash
cd login
```

Instale as dependências:

```bash
npm install
```
```bash
npm i mocha
```
```bash
npm install --save-dev mochawesome
```

## Executando os Testes

Para executar os testes:
```bash
npx mocha
```

Executar testes com relatório:
```bash
npx mocha --reporter mochawesome
```

## Casos de Teste Automatizados
Atualmente o projeto cobre:

- Validação de login com credenciais corretas
- Validação de senha incorreta
- Validação de conta expirada
- Validação de usuário não cadastrado