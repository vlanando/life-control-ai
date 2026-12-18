# LIFE CONTROL AI (versão web / PWA)

Organizador pessoal offline-first. Sem login, sem servidor, dados em IndexedDB no próprio aparelho.

## Estado real desta entrega
- **Pronto:** Início, Tarefas (criar/editar/excluir/concluir, prioridade, categoria, prazo, duração, recorrência diária/semanal/mensal, observações, busca), Analista (regras), notificações locais com app aberto, backup JSON, PWA com service worker.
- **Analista:** análise por **regras** sobre seus dados. Não é IA generativa.
- **Não feito:** IA local (GGUF/WebLLM), calendário, metas, planejamento semanal, projeto Expo/React Native, banco SQLite, builds nativos, sincronização.
- **Não testado:** esta versão foi escrita sem acesso à internet e sem navegador no ambiente; nenhum teste em navegador foi executado. Teste antes de confiar.

## Publicar no GitHub Pages
1. Crie (ou use) o repositório público e envie **todos** os arquivos, incluindo a pasta `.github` (no upload pelo site, arraste a pasta inteira).
2. Em Settings → Pages → Source, escolha **GitHub Actions**.
3. Faça um commit na `main`; o workflow publica em `https://SEU_USUARIO.github.io/NOME_DO_REPO/`.
Os caminhos são relativos, então funciona em subpasta.

## Instalar
- **Android (Chrome):** abra o link → menu ⋮ → Instalar app.
- **iPhone (Safari):** abra o link → Compartilhar → Adicionar à Tela de Início. (O ícone é SVG; se o iOS mostrar um ícone genérico, troque por PNG 180×180.)
- **Windows (Chrome/Edge):** ícone de instalar na barra de endereço.

## Notificações
Avisam até 15 min antes e quando atrasa, **somente com o app aberto**. Em segundo plano exigem a versão nativa.

## Próximos passos
Migrar para Expo + Expo Router + SQLite e usar `expo-notifications`; IA local: Android via llama.rn com GGUF (ex.: Qwen2.5 1.5B Q4, ~1 GB, 3 GB+ de RAM); web via WebLLM (WebGPU, exige download de centenas de MB).
