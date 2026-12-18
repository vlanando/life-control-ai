# Guia para enviar o LIFE CONTROL AI ao GitHub

## 1. Criar o repositório
1. Entre em https://github.com/new
2. Nome: `life-control-ai`
3. Escolha **Private** (ou Public se quiser publicar a versão web pelo GitHub Pages).
4. Não marque README, .gitignore ou licença.
5. Clique em **Create repository**.

## 2. Enviar os arquivos
1. Baixe e extraia `life-control-ai-projeto.zip` no computador.
2. Abra o repositório recém-criado no GitHub.
3. Clique em **Add file** > **Upload files**.
4. Abra a pasta extraída `life-control-ai` e selecione TODO o conteúdo dela, incluindo pastas `app`, `src` e `assets` e arquivos ocultos como `.gitignore`.
5. Arraste os arquivos para a página do GitHub. Não envie a pasta externa como uma pasta dentro de outra.
6. Em **Commit changes**, escreva `Primeira versão do LIFE CONTROL AI` e confirme.

## 3. Conferir
Na página principal do repositório, devem aparecer `app`, `src`, `assets`, `package.json`, `app.json`, `README.md` e `.gitignore`.

## 4. Rodar e testar depois
Com Node.js instalado, baixe o repositório (Code > Download ZIP), extraia e execute na pasta do projeto:

```bash
npm install
npx expo install --fix
npx expo start
```

Para testar a versão web:

```bash
npm run web
```

## Observações importantes
- O repositório guarda o código; ele não instala sozinho o aplicativo no celular.
- GitHub Pages pode hospedar uma versão web estática depois de configurarmos o deploy.
- Para compilar e instalar o app nativo no iPhone é necessário macOS/Xcode ou um serviço de build como EAS.
- A base atual é um MVP: cadastro, conclusão e exclusão de tarefas, armazenamento local e analista simples. A IA generativa avançada offline ainda precisa receber um modelo local e integração específica; isso não está pronto nesta primeira entrega.
- Notificações locais são previstas no Android/iOS. No navegador, notificações e execução em segundo plano dependem do navegador e do sistema.
