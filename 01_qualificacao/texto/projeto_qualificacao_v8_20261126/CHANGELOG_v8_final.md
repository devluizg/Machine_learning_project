# CHANGELOG_v8_final

Alvo: `projeto_qualificacao_v8_20261126`.

## 1. Alterações aplicadas

| Item | Situação | Arquivo / linhas | Registro |
|---|---|---|---|
| A1 | Aplicado | `capitulos/capitulo5.tex:17` | Oito substituições literais: `SÉRIE/ANO` → Ensino Médio; `NOME DA ESCOLA` → Escola Pública Celso Rodrigues; `ESTADUAL OU MUNICIPAL` → estadual, vinculada à Secretaria de Estado de Educação do Pará (SEDUC-PA); `MUNICÍPIO` → Santo Antônio do Tauá, Pará; `COMPONENTE CURRICULAR` → Computação; `NÚMERO` → 60; `FAIXA ETÁRIA` → 15 a 18; `ENCONTROS POR SEMANA` → um. A redação ao redor dos marcadores foi preservada. |
| A2 | Aplicado | `capitulos/capitulo5.tex:85` | `LOCAL DE GUARDA` → computador pessoal do pesquisador, em pasta criptografada, e HD externo guardado em armário trancado na residência do pesquisador. |
| A3 | Aplicado | `capitulos/capitulo5.tex:59` | O parágrafo que ocupava o final da seção 5.4 e continha `\lacuna{TEMPO}` foi substituído pelo parágrafo fornecido, com "quinze minutos" e "dez minutos". Não foi acrescentado um segundo parágrafo, para não duplicar o texto já existente. |
| A4 | Aplicado | `capitulos/capitulo7.tex:5-26` | Tabela `tab:cronograma` substituída integralmente pelas sete linhas fornecidas. A linha `colspec = {X1.45,l,m X3.65,l,m X3.0,l,m}` foi ajustada, após falha de compilação, para `colspec = {X[1.45,l,m] X[3.65,l,m] X[3.0,l,m]}` (mesmos valores, sintaxe válida do `tabularray`); demais linhas permanecem literais. |
| A5 | Aplicado | `apendices/i_anuencia_escola.tex:3` | O arquivo continha apenas `\chapter{...}` e `\lacuna{CONTEÚDO A INSERIR}`; não havia parágrafo textual. A frase foi inserida imediatamente após essa única linha de conteúdo, preservando o marcador. |
| A6 | NÃO APLICADO | `apendices/g_tcle_responsaveis.tex` | O arquivo não contém "seção 10 (Contatos)" nem contato do CEP/ICS-UFPA; possui somente `\chapter{...}` e `\lacuna{CONTEÚDO A INSERIR}`. Inserir a linha exigiria criar a seção e o contato, o que não foi autorizado. |
| A7 | NÃO APLICADO | `apendices/g_tcle_responsaveis.tex` | As âncoras `\lacuna{E-MAIL}` (pesquisador), `\lacuna{TELEFONE}`, `\lacuna{E-MAIL}` (orientador) e `\lacuna{LOCAL DE GUARDA}` não existem nesse arquivo. O único `LOCAL DE GUARDA` do projeto estava em `capitulos/capitulo5.tex:85` e foi preenchido em A2. |
| A8 | Aplicado | ver item 2 | Varredura realizada em todos os arquivos `.tex` da v8. |
| A9 | Aplicado | ver item 3 | Compilação executada. |

Observação factual sobre A1: a substituição literal produziu, na linha 17, a sequência "uma turma de Ensino Médio do Ensino Médio" e "com um encontros semanais". Nenhuma dessas sequências foi reescrita, por não constar do escopo das alterações.

## 2. Marcadores `\lacuna{}` remanescentes

Todos os dez abaixo estão na linha 2 de cada arquivo e são `\lacuna{CONTEÚDO A INSERIR}`:

1. `apendices/a_diagnostico.tex:2`
2. `apendices/b_registros_curtos.tex:2`
3. `apendices/c_instrumento_final.tex:2`
4. `apendices/d_questionario_percepcao.tex:2`
5. `apendices/e_rubrica.tex:2`
6. `apendices/f_roteiro_encontros.tex:2`
7. `apendices/g_tcle_responsaveis.tex:2`
8. `apendices/h_assentimento.tex:2`
9. `apendices/i_anuencia_escola.tex:2`
10. `apendices/j_confidencialidade.tex:2`

Total: 10 marcadores. Nenhum outro `\lacuna{}` permanece nos capítulos, elementos ou preâmbulo. A6 e A7 não introduziram marcadores novos porque não foram aplicadas.

## 3. Estado da compilação

A primeira tentativa com a tabela fornecida em A4 falhou (`Package tabularray Error: Unknown column type 1!`); após o ajuste sintético mínimo do `colspec` descrito em A4, a sequência completa foi executada: `pdflatex -interaction=nonstopmode -halt-on-error`, `bibtex main`, `pdflatex`, `pdflatex`. As quatro etapas terminaram com código 0. Não há erros de compilação, referências cruzadas indefinidas nem citações indefinidas no log final.

Novo PDF: `main.pdf`, 57 páginas. Os valores inseridos em A1, A2 e A3, a nova tabela de cronograma e a frase de A5 foram confirmados no texto extraído do PDF.
