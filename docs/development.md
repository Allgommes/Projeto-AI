## Desenvolvimento local

Este guia resume o setup minimo para correr e evoluir o Projeto-AI.

## Requisitos

- Python instalado
- Ambiente virtual `.venv`
- Dependencias instaladas a partir de `requirements.txt`

## Arranque local

No PowerShell:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy RemoteSigned
.\.venv\Scripts\Activate.ps1
python app.py
```

Depois abrir:

```text
http://127.0.0.1:5000
```

## Validacoes rapidas

Validar sintaxe do backend:

```powershell
python -m py_compile app.py
```

Validar o scanner de seguranca:

```powershell
python .github\skills\security-scan\scanner.py .
```

## Convencoes praticas

- Frontend principal em `index.html`, `css/styles.css` e `js/script.js`
- Backend concentrado em `app.py`
- Dados locais guardados em `data/contacts.db`
- Nao versionar `.venv`, `__pycache__` e a base SQLite local
