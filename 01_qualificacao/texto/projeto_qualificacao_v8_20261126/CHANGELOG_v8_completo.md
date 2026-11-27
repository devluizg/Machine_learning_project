# CHANGELOG_v8_completo

Alvo: `projeto_qualificacao_v8_20261126`. Nenhum arquivo fora da pasta `apendices/` foi alterado nesta etapa.

## 1. Apêndices colados e redigidos

### Colados integralmente (Parte 1)
- `apendices/g_tcle_responsaveis.tex` — Termo de Consentimento Livre e Esclarecido dos Responsáveis Legais, com 11 seções, contatos do CEP/ICS-UFPA e da SEDUC-PA e campos de assinatura.
- `apendices/h_assentimento.tex` — Termo de Assentimento Livre e Esclarecido do Estudante, em linguagem acessível, com perguntas sobre risco, voluntariedade, sigilo e devolutiva.
- `apendices/i_anuencia_escola.tex` — Carta de Anuência da Direção da Escola, com vínculo com a SEDUC-PA, período previsto para abril e maio de 2027 e lista de ciência da direção.

### Redigidos com base nos capítulos 2, 3 (seção 3.5), 4, 5 (seções 5.4 e 5.5) e `secao_1_2_exata.tex` (Parte 2)
- `apendices/a_diagnostico.tex` — diagnóstico com quatro questões abertas, uma por dimensão da rubrica, com espaço de resposta e nota de rodapé sobre a avaliação escolar.
- `apendices/b_registros_curtos.tex` — modelo reproduzido para os encontros 2 (regressão), 4 (\textit{k}-NN) e 6 (\textit{k}-means), com os cenários definidos no capítulo 4.
- `apendices/c_instrumento_final.tex` — bloco 1 com as mesmas quatro questões do diagnóstico em contextos trocados; bloco 2 com desafio de transferência inédito.
- `apendices/d_questionario_percepcao.tex` — três escalas simples e pergunta aberta, com nota de rodapé sobre não ser medida de aprendizagem.
- `apendices/e_rubrica.tex` — quatro dimensões, níveis 0, 1 e 2, exemplos delimitadores e coluna para justificativa curta.
- `apendices/f_roteiro_encontros.tex` — oito encontros com foco, atividade do estudante, mediação, questão formativa, produção de dados e adaptação sem laboratório; inclui roteiro de anotações docentes.
- `apendices/j_confidencialidade.tex` — termo de confidencialidade do segundo avaliador com campos para nome, função, assinatura e data.

Os sete apêndices pedagógicos já haviam sido redigidos na etapa anterior; seus conteúdos foram conferidos quanto aos requisitos da Parte 2 e mantidos, sem nova alteração.

Todos os dez arquivos de `apendices/` estão agora sem `\lacuna{CONTEÚDO A INSERIR}`. A presença dos dez capítulos foi confirmada no texto extraído do PDF.

## 2. Marcadores `\lacuna{}` remanescentes

Todos os cinco estão na linha 25 de `apendices/g_tcle_responsaveis.tex`, no item 10 (Contatos):

1. `apendices/g_tcle_responsaveis.tex:25` — `\lacuna{E-MAIL PESQUISADOR}`
2. `apendices/g_tcle_responsaveis.tex:25` — `\lacuna{TELEFONE PESQUISADOR}`
3. `apendices/g_tcle_responsaveis.tex:25` — `\lacuna{E-MAIL ORIENTADOR}`
4. `apendices/g_tcle_responsaveis.tex:25` — `\lacuna{REGIONAL}`
5. `apendices/g_tcle_responsaveis.tex:25` — `\lacuna{ENDEREÇO DA REGIONAL}`

Não há outros marcadores em `.tex`, `.txt` ou `.bib` da versão 8.

## 3. Estado da compilação

Sequência executada em `main.tex`: `pdflatex -interaction=nonstopmode -halt-on-error`, `bibtex main`, `pdflatex`, `pdflatex`. As quatro etapas terminaram com código 0. Não há erros de compilação, referências cruzadas indefinidas nem citações indefinidas nos logs.

Novo PDF: `main.pdf`, 67 páginas. Os marcadores remanescentes aparecem em vermelho no item de contatos do TCLE, conforme a definição de `\lacuna{}` no preâmbulo.
