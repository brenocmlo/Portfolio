# Automação: Muse (LinkedIn) + GitHub → Portfólio

Este repositório possui sincronização automática de projetos em [`src/data/projects.json`](./src/data/projects.json) via GitHub Actions (`.github/workflows/sync-projects.yml`).

## 1. Conectar o Muse (quando ele gerar um post de projeto no LinkedIn)

Configure uma ação HTTP (via conector MCP do Muse ou fluxo no n8n) para disparar este endpoint oficial do GitHub:

- **URL**: `POST https://api.github.com/repos/brenocmlo/Portfolio/dispatches`
- **Headers**:
  - `Accept: application/vnd.github+json`
  - `Authorization: Bearer <SEU_GITHUB_FINE_GRAINED_TOKEN>` (permissão: *Contents: Read and write* apenas no repo `Portfolio`)
  - `Content-Type: application/json`
- **Body JSON**:
```json
{
  "event_type": "new-project",
  "client_payload": {
    "title": "Nome do Projeto",
    "subtitle": "Subtítulo curto (ex: Pipeline ETL & Power BI)",
    "description": "Problema -> solução -> resultado em número.",
    "tags": ["Python", "SQL Server", "Power BI"],
    "category": "data",
    "link": "https://www.linkedin.com/in/breno-camelo",
    "image": null,
    "source": "muse-linkedin"
  }
}
```

Assim que o Muse disparar esse POST:
1. O GitHub Actions atualiza `src/data/projects.json`.
2. Roda `npm run build` para garantir que nada quebrou.
3. Abre um **Pull Request** automático na branch `main` (e a Automação Agendada do Antigravity revisa tradução EN/PT-BR e polimento).

## 2. Sincronizar projetos do GitHub automaticamente

Basta adicionar o tópico **`portfolio`** em qualquer repositório público seu no GitHub. Todos os dias às 08:00 (horário de Fortaleza), o workflow detecta repositórios novos com essa tag e abre um PR automático.

## 3. Adicionar manualmente pelo celular (sem código)

No GitHub, acesse **Actions → Sync Portfolio Projects → Run workflow**, preencha os campos e clique em rodar.
