# Estudo para concursos

App de estudo para concursos, pensado para celular e tablet com caneta. Funciona offline depois de aberto uma vez. Cada matéria tem sua cor e seu progresso; o plano de estudos é um só.

## Matérias

- **Português**: gramática e interpretação de textos (26 capítulos)
- **Veterinária**: SUS, epidemiologia, vigilância, zoonoses, programas sanitários (PNCEBT, PNCRH, PNSA, PNSS, PNSE, EEB e aftosa), IN 50, vacinação, farmacologia, clínica, ética
- **RIISPOA**: Decreto 9.013/2017 por capítulos, com lei seca literal, destaques de prazos, proibições e exceções, e cartões de cada produto
- **Matemática**, **Raciocínio lógico** e **Informática**
- **Direito constitucional**, **Direito administrativo** e **LGPD**

## O que tem

- Aulas do zero, com exemplos certo × errado, exceções, esquemas e desenhos; resumo e mapa mental separados
- Lei seca com o texto oficial, sem paráfrase (as explicações ficam fora da lei)
- Siglas explicadas na primeira vez que aparecem na aula
- Questões comentadas, simulados no formato das bancas (Fafipa, FURB, Cebraspe, FGV, AOCP) e caderno de erros
- Revisão espaçada, mapa de calor do que mais cai e mapeamento de provas de veterinária
- Plano de estudos automático até a data da prova e lembrete semanal (arquivo de calendário)
- Caderno para escrever com caneta e quadro para resolver contas

## Como instalar

**Android (Chrome):** abra o endereço do app, toque no menu (⋮) e em *Instalar app*. Abra uma vez pelo ícone; depois funciona sem internet.

**iPhone (Safari):** abra o endereço, toque em *Compartilhar* e em *Adicionar à Tela de Início*.

Quando houver versão nova, o app baixa sozinho na próxima vez que abrir com internet. Feche e abra de novo para usar a versão nova.

## Seus dados

O progresso fica salvo no aparelho. A sincronização entre aparelhos é opcional: entrando com o e-mail em *Conta e sincronização*, o progresso é guardado numa conta própria, e cada pessoa só tem acesso aos próprios dados. Sem entrar, nada sai do aparelho; use *Progresso → Backup* para levar o progresso de um aparelho para outro.

## Referências

A estrutura dos capítulos de Português segue o livro *Gramática Comentada com Interpretação de Textos para Concursos*, de Adriana Figueiredo; o texto das aulas e das questões foi escrito para este projeto. Desenhos de animais: Twemoji (CC-BY 4.0). Leitura de PDF: PDF.js (Apache 2.0). Fonte IBM Plex Sans (SIL Open Font License, OFL.txt).

## Arquivos

- `index.html`: o app inteiro
- `sw.js`: guarda o app no aparelho para uso offline
- `manifest.webmanifest` e `icon-*.png`: instalação como app
- `pdf.min.js` e `pdf.worker.min.js`: leitura de PDF na importação da lei seca
- `ibm-plex-sans-*.woff2`: fonte
