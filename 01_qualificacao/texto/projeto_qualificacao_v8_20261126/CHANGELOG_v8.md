# CHANGELOG_v8

Destino: `projeto_qualificacao_v8_20261126`. Origem: `projeto_qualificacao_v7_20261030` (copiada integralmente, 31 arquivos; nenhum arquivo da v7 foi alterado).

## 1. Edições aplicadas e não aplicadas

O enunciado menciona "apenas E1 a E16", mas relaciona explicitamente E17, E18 e E19; estas três também foram executadas. Não houve item "NÃO APLICADO": todos os alvos foram localizados exatamente e substituídos/inseridos conforme o texto fornecido.

| Item | Arquivo | Linhas na v8 |
|---|---|---|
| E1 | `main.tex` | 1 |
| E2 | `main.tex` | 37 |
| E3 | `capitulos/capitulo5.tex` | 17 (parágrafo 1), 19 (parágrafo 2, inalterado), 21 (parágrafo 3), 23 (parágrafo 4) |
| E4 | `capitulos/capitulo5.tex` | 75-89 (conteúdo da seção 5.6) |
| E5 | `capitulos/capitulo6.tex` | 19 |
| E6 | `capitulos/capitulo6.tex` | 33-58 (seção, tabela `tab:riscos` e parágrafo final) |
| E7 | `capitulos/capitulo6.tex` | 17 |
| E8(a) | `capitulos/capitulo4.tex` | 62 |
| E8(b) | `capitulos/capitulo4.tex` | 54 |
| E8(c) | `capitulos/capitulo4.tex` | 68 |
| E8(d) | `capitulos/capitulo4.tex` | 112 |
| E8(e) | `capitulos/capitulo4.tex` | 82 |
| E9 | `capitulos/capitulo4.tex` | 84-106 (tabela `tab:encontros`) |
| E10 | `capitulos/capitulo5.tex` | 59 |
| E11 | `capitulos/capitulo5.tex` | 73 |
| E12 | `capitulos/secao_1_2_exata.tex` | 11 |
| E13 | `capitulos/capitulo7.tex` | 3 e 5-26 (tabela `tab:cronograma`) |
| E14 | `capitulos/capitulo7.tex` | 28-52 (seção e tabela `tab:orcamento`) |
| E15 | `referencias/ref_documento.bib` | 306-313 e 314-321 |
| E16 | `main.tex`; `apendices/*.tex` | `main.tex` 200-212; dez arquivos criados |
| E17 | `elementos/resumo.tex` | 13 |
| E18 | varredura | ver item 3 |
| E19 | compilação | ver item 4 |

## 2. Marcadores `\lacuna{}` presentes

`capitulos/capitulo5.tex:17` — `SÉRIE/ANO`; `NOME DA ESCOLA`; `ESTADUAL OU MUNICIPAL`; `MUNICÍPIO`; `COMPONENTE CURRICULAR`; `NÚMERO`; `FAIXA ETÁRIA`; `ENCONTROS POR SEMANA`.
`capitulos/capitulo5.tex:59` — `TEMPO` (duas ocorrências).
`capitulos/capitulo5.tex:85` — `LOCAL DE GUARDA`.
`apendices/a_diagnostico.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/b_registros_curtos.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/c_instrumento_final.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/d_questionario_percepcao.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/e_rubrica.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/f_roteiro_encontros.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/g_tcle_responsaveis.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/h_assentimento.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/i_anuencia_escola.tex:2` — `CONTEÚDO A INSERIR`.
`apendices/j_confidencialidade.tex:2` — `CONTEÚDO A INSERIR`.

Total: 21 marcadores. Nenhum foi preenchido.

## 3. Ocorrências remanescentes da varredura E18

Nenhuma substituição foi feita além das edições E1 a E17. Nos fontes `.tex`/`.bib` da v8 restou apenas:

- `capitulos/capitulo5.tex:51` — "Quando for viável, a clareza dos enunciados será verificada com pessoa de perfil próximo ao público que não participe da pesquisa." Não contradiz E3, E4, E8 nem E13 (refere-se à leitura de enunciados por pessoa externa, não a aplicação com estudantes); listada para decisão do autor.
- Não restam, nos fontes, "novembro de 2026" associada à aplicação, "dados próprios", "medidas da própria turma", "protocolo de aplicação" ou "comitês de ética aplicáveis".

Artefato gerado não recomposto pelo `pdflatex` (cópia integral da v7, mantida sem alteração): `main.txt` contém ocorrências antigas nas linhas 274 ("medidas da própria turma"), 958 ("dados próprios"), 1129 ("novembro de 2026"), 1203 e 1261 ("Quando for viável") e 1357 ("novembro de 2026"). Listadas para decisão do autor; não editadas.

## 4. Estado da compilação

Sequência executada em `main.tex`: `pdflatex -interaction=nonstopmode -halt-on-error`, `bibtex main`, `pdflatex`, `pdflatex`. As quatro etapas terminaram com código 0; não há erros de compilação, referências cruzadas indefinidas nem citações indefinidas no log final. Persistem apenas avisos `pdfTeX warning (ext4): destination with the same identifier (name{page.N}) has already been used`, também presentes na compilação da v7, decorrentes da numeração Reiniciada em elementos pré-textuais.

Novo PDF: `main.pdf`, 57 páginas (a v7 tinha 41). Os marcadores `\lacuna{}`, as três novas tabelas, a seção de orçamento e os dez apêndices estão presentes no PDF conferido por extração de texto.
