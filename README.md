# Projeto-AI

Projeto web com Flask para apresentar conteudo de IA e recolher mensagens de contacto.
O backend persiste os dados em SQLite local.

## Tecnologias

- Python 3
- Flask 3.1.1
- HTML, CSS e JavaScript
- SQLite

## Estrutura do projeto

```text
Projeto-AI/
|- app.py
|- index.html
|- requirements.txt
|- css/
|  |- styles.css
|- js/
|  |- script.js
|- data/
|  |- contacts.db
|- docs/
|  |- README.md
|  |- architecture.md
|  |- development.md
|  |- github-structure.md
```

## Clonar o projeto

```bash
git clone https://github.com/Allgommes/Projeto-AI.git
cd Projeto-AI
```

## Instalar e iniciar

### Windows PowerShell

```powershell
python -m venv .venv
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

### Linux/macOS

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

Abrir no navegador:

```text
http://127.0.0.1:5000
```

## Validacoes rapidas

```bash
python -m py_compile app.py
```

## Endpoints

- `GET /` serve a pagina principal
- `GET /api/health` devolve estado da API
- `POST /api/contact` guarda mensagens de contacto em `data/contacts.db`

## Seguranca e dados sensiveis

- Nao foram encontrados segredos hardcoded no codigo-fonte do projeto.
- O ficheiro `data/contacts.db` pode conter dados pessoais do formulario; nao deve ser partilhado.
- O `.gitignore` ja protege `.venv`, `.env` e `data/contacts.db` para evitar leaks acidentais.
- Em producao, recomenda-se executar Flask com `debug=False`.

## Imagens do projeto

![Screenshot da interface 1](https://drive.google.com/uc?export=view&id=1C4lFew1fPBk1zOAvMnoyBm9-U8RViYhc)

![Screenshot da interface 2](https://drive.google.com/uc?export=view&id=1HCMkK46tTMht-BJl7rXiOeClKNFwbisZ)

![Screenshot da interface 3](https://drive.google.com/uc?export=view&id=1yW80uCAaohlDs3eE0u5a5DnLPFSIAibj)

![Screenshot da interface 4](https://drive.google.com/uc?export=view&id=1vAP5M5Gy1sdOjzid6EvWhrLgDYmxWeD7)

![Screenshot da interface 5](https://drive.google.com/uc?export=view&id=17WAxpCokOmamsPJdOsoRIl8TuRMgfKZI)

## Documentacao

- `docs/README.md`
- `docs/architecture.md`
- `docs/development.md`
- `docs/github-structure.md`

## Licenca

Projeto sob licenca MIT.
