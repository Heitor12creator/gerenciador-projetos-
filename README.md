# Gerenciador de projetos e tarefas

Back-end REST em Node.js, Express e MySQL, organizado em serviços de usuários, projetos, tarefas e integração de feriados. SOA implementada como serviços lógicos dentro de uma aplicação única (não são microsserviços independentes).

## Executar
1. Instale Node.js 18+ e MySQL Server. Abra database/schema.sql no MySQL Workbench e execute o script inteiro.
2. Abra esta pasta no VS Code. Copie .env.example para .env e configure a senha do MySQL.
3. No terminal execute `npm install` e `npm start`.
4. Acesse http://localhost:3000 ou utilize Postman.

## Testar no Postman
Envie JSON com Content-Type application/json. Crie na ordem abaixo (ajuste os IDs conforme as respostas).

POST /usuarios
{"nome":"Ana","email":"ana@example.com"}

POST /projetos
{"nome":"Projeto acadêmico","descricao":"Sistema web","usuario_id":1}

POST /tarefas
{"titulo":"Entrega","descricao":"Enviar trabalho","status":"pendente","prazo":"2026-12-25","projeto_id":1}

Para cada uma das três rotas: GET /entidade lista; GET /entidade/1 consulta; PUT /entidade/1 atualiza (envie todos os campos do POST); DELETE /entidade/1 exclui. Use o endereço base http://localhost:3000. Excluir usuário ou projeto também exclui seus dependentes.

Ao criar ou atualizar tarefa, o serviço consulta a BrasilAPI e retorna um aviso se o prazo for feriado nacional. Se a API estiver indisponível, o registro continua salvo e a resposta informa a falha da consulta.

## Arquitetura
Cliente -> rotas REST -> serviços -> modelos/repositório -> MySQL. Serviço de tarefas -> serviço de feriados -> BrasilAPI. Relações: usuário 1:N projeto; projeto 1:N tarefa.
