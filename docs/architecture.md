## Arquitetura

O Projeto-AI e uma aplicacao web leve com frontend estatico e backend local em
Flask.

## Camadas principais

- Frontend: `index.html`, `css/styles.css`, `js/script.js`
- Backend: `app.py`
- Persistencia: `data/contacts.db` com SQLite
- Automacao do repositorio: `.github/`

## Fluxo principal do formulario

1. O utilizador preenche o formulario na homepage.
2. O frontend envia os dados para `POST /api/contact` em JSON.
3. O backend valida os campos `name`, `email`, `subject` e `message`.
4. Os dados sao guardados na tabela `contact_messages` em SQLite.
5. A API devolve uma resposta JSON com o `id` criado e uma mensagem de sucesso.

## Endpoints atuais

- `GET /`: devolve o website principal
- `GET /api/health`: healthcheck simples
- `POST /api/contact`: guarda submissões do formulario

## Decisoes atuais

- Flask foi escolhido pela simplicidade para desenvolvimento local.
- SQLite reduz setup e facilita testes iniciais.
- GSAP e usado para dar mais qualidade visual e transicoes controladas.

## Limites conhecidos

- O projeto esta preparado para ambiente local, nao para producao completa.
- `debug=True` continua ativo em `app.py` e deve ser revisto antes de deploy.
- A validacao do backend ainda e simples e pode ser reforcada no futuro.
