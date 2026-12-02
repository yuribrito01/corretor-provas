# Corretor de Provas

App web para corrigir as folhas de respostas de bolinhas por foto.

- **Tirar foto** ou **carregar várias imagens** de uma vez (também aceita arrastar e colar).
- Encontra os quatro quadrados pretos, corrige a perspectiva e a rotação da foto e lê o **número de chamada** e as **60 questões**.
- Mostra a foto com acertos, erros e marcações duvidosas; um toque numa bolinha corrige a leitura.
- **Gabaritos editáveis**: provas, componentes (faixa de questões e valor por acerto), itens manuais (estudos de caso) e notas extras (dissertativa).
- **Turmas com lista de chamada** (colar a lista ou carregar CSV): o app mostra o nome do estudante pelo número.
- Guarda as notas no próprio navegador e **exporta CSV** (abre no Excel). Tem backup/restauração em JSON.

Funciona sem servidor: todo o processamento acontece no aparelho. Nenhuma foto é enviada para a internet.

## Provas já cadastradas
- Desenvolvimento de Sistemas – 2ª série (4 × 15 questões + dissertativa)
- Administração – 3ª série e Logística – 3ª série (6 × 10 questões + estudo de caso)
- Logística – Simulado Integrado e Administração – Simulado Integrado (3 × 20 questões + 2 estudos de caso)

## Publicação
O site é publicado pelo GitHub Pages a partir da branch `main` (pasta raiz).

## Planilha compartilhada (tempo real)

1. Abra a planilha > Extensões > Apps Script, cole `apps-script/Codigo.gs`, troque a `SENHA` e implante como **App da Web** (executar como você, acesso para qualquer pessoa).
2. No app: *Planilha compartilhada (tempo real)* > cole o endereço do app da Web e a senha > Conectar.
3. Botão **Copiar link para os colegas**: quem abrir o link já fica conectado.

As notas ficam no aparelho e na planilha (abas `Notas` e `dados`). O que foi corrigido antes de ligar sobe sozinho na primeira sincronização.
