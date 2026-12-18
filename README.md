# LIFE CONTROL AI

Aplicativo independente de organização pessoal para Android, iOS e web, com armazenamento local e base para IA offline.

## O que já está no projeto
- Cadastro, conclusão e exclusão de tarefas.
- Banco SQLite no Android/iOS.
- Persistência local no navegador.
- Solicitação de permissão e agendamento de lembrete local no Android/iOS.
- Analista offline inicial baseado nas tarefas.
- Estrutura isolada para integrar um modelo de linguagem local.

## Requisitos
- Node.js LTS
- Git
- Android Studio para compilar Android
- macOS + Xcode para compilar iOS nativo
- Expo Go para testes básicos; módulos nativos como llama.rn exigem development build.

## Instalação
```bash
npm install
npx expo install --fix
npx expo start
```

## Executar
```bash
npm run android
npm run ios
npm run web
```

## IA avançada totalmente offline: etapa obrigatória
O projeto separa o analista determinístico do modelo generativo. Para uma IA realmente conversacional offline:
1. Escolha um modelo GGUF instruct quantizado compatível com a memória do aparelho.
2. Faça o download do modelo enquanto houver internet.
3. Armazene o arquivo no diretório privado do aplicativo.
4. Integre o carregamento e a inferência usando a API da versão instalada de `llama.rn`.
5. Teste consumo de RAM, temperatura, velocidade e retomada após fechar o app.
6. Na web, implemente um adaptador separado com runtime WebGPU/WASM; o suporte varia por navegador e dispositivo.

Não há um modelo de IA embutido no ZIP: modelos grandes aumentariam muito o tamanho do pacote e precisam ser escolhidos conforme o aparelho. Até a integração, o analista básico continua funcionando offline.

## Notificações
- Android/iOS: lembretes locais podem ser agendados sem internet após a permissão.
- iOS: notificações locais funcionam com o app fechado, mas devem respeitar permissões e limites do sistema.
- Web: notificações e execução em segundo plano variam por navegador. Não conte com lembretes web confiáveis quando o navegador estiver totalmente encerrado.

## Limitações e próximos módulos
Este é um MVP funcional de tarefas, não uma versão final de produção. Ainda precisam ser implementados: edição de tarefas, data/hora e prioridade, recorrência, categorias, agenda, sincronização opcional entre dispositivos, exportação/backup e integração real do LLM. Para publicar no iPhone, será necessário compilar e assinar o app com ferramentas Apple.
