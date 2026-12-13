# Estudo para concursos

App de estudo para concursos, pensado para tablet com caneta. Funciona offline depois de aberto uma vez. Cada matéria tem sua cor e seu progresso; o plano de estudos é um só.

- **Português** (lilás): gramática e interpretação de textos.
- **Veterinária** (verde): conhecimentos específicos de Medicina Veterinária — SUS, inspeção de produtos de origem animal (RIISPOA), epidemiologia, vigilância, zoonoses, PNCEBT, PNCRH, vacinação, farmacologia, clínica, ética e responsabilidade técnica. As normas foram conferidas no texto oficial em dezembro de 2026.

## O que tem em Português

- 26 capítulos de gramática e interpretação de textos, com aula do zero, exemplos certo × errado, exceções, macetes, resumo e mapa mental
- 336 questões comentadas, incluindo questões inéditas no estilo Cebraspe, FGV, Cesgranrio e Fafipa
- Simulados com nota, caderno de erros e revisão espaçada no esquema do Anki (com exportação para o Anki)
- Mapa de calor do que mais cai, progresso por tema e estimativa de tempo
- Plano de estudos: ciclo, cronômetro, revisões de 1, 7 e 30 dias e constância
- Caderno para escrever com caneta (pautado, quadriculado ou liso) e rascunho por cima da tela
- Marcações no texto (revisar, estudar mais, anotação) e significado de palavras: glossário de gramática e dicionário (Wikcionário, com cópia no aparelho das palavras já consultadas)

## Como instalar no tablet Android

1. Abra o endereço do app no Chrome, com internet.
2. Toque no menu (⋮) e em **Instalar app** (ou **Adicionar à tela inicial**).
3. Abra uma vez pelo ícone. A partir daí funciona sem internet.

Quando houver versão nova, o app baixa sozinho na próxima vez que abrir com internet. Feche e abra de novo para usar a versão nova.

## Seus dados

O progresso, as anotações e as páginas do caderno ficam salvos só no aparelho, no armazenamento do navegador. Nada é enviado para este repositório nem para outro servidor.

Para levar o progresso para outro aparelho, use **Progresso → Backup do progresso**: exporte num aparelho e importe no outro.

Limpar os dados do Chrome ou desinstalar o app apaga o progresso. Faça backups de vez em quando.

## Referência

A estrutura dos capítulos segue o livro *Gramática Comentada com Interpretação de Textos para Concursos*, de Adriana Figueiredo. O texto das aulas e das questões foi escrito para este projeto e não reproduz o livro.

## Arquivos

- `index.html`: o app inteiro (conteúdo, estilos e código)
- `sw.js`: guarda o app no aparelho para uso offline
- `manifest.webmanifest` e os arquivos `icon-*.png`: instalação como app
- arquivos `ibm-plex-sans-*.woff2`: fonte IBM Plex Sans, licença SIL Open Font License (`OFL.txt`)
