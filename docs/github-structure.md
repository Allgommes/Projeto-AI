## Estrutura `.github`

Esta pasta organiza a camada de automacao, agentes e memoria do repositorio.

## Pastas principais

- `.github/agents/`: agentes especializados para tarefas recorrentes
- `.github/skills/`: skills reutilizaveis com instrucoes e scripts
- `.github/memories/`: contexto persistente do projeto em Markdown
- `.github/workflows/`: pipelines de CI

## Agentes atuais

- `code-reviewer.agent.md`: revisao de alteracoes com foco em regressao e risco
- `frontend-designer.agent.md`: trabalho de interface, UX e animacoes
- `backend-api.agent.md`: rotas Flask, validacao e persistencia

## Skill atual

- `security-scan`: varredura leve de riscos comuns no repositorio

## Workflow atual

O workflow `ci.yml` instala dependencias, valida `app.py` e testa o contrato do
endpoint `POST /api/contact`.

## Como evoluir esta estrutura

- Adicionar novos agentes por especialidade
- Adicionar skills por dominio tecnico
- Documentar novas convencoes em `.github/memories/`
- Expandir a CI para testes de frontend e deploy
