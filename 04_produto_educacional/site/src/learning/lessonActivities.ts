import type { LessonActivitySpec } from './LessonActivitySheet';

export const lessonActivities: Record<string, LessonActivitySpec> = {
  'diagnostico-inicial': {
    moduleId: 'diagnostico-inicial',
    lessonTitle: 'Encontro 1: Diagnóstico inicial (Apêndice A)',
    situation:
      'Responda com as suas palavras. Não existe pegadinha e esta atividade não vale nota — queremos entender como você pensa hoje sobre dados, gráficos e decisões automáticas.',
    questions: [
      {
        id: 'q1-origem-finalidade',
        title: 'Questão 1 — De onde vêm os dados e para que servem?',
        prompt:
          'Olhe a tabela acima com a quantidade de passos e a distância de 4 caminhadas feitas pela turma. De onde vêm esses números e como eles podem ajudar a estimar (prever) a distância de uma 5ª caminhada?',
        rows: 3,
      },
      {
        id: 'q2-leitura-visual',
        title: 'Questão 2 — Lendo dois pontos no gráfico',
        prompt:
          'Imagine esses mesmos dados da tabela em um gráfico (passos na linha de baixo e distância na linha em pé). Se o ponto B aparece mais à direita e mais acima que o ponto A, o que isso diz sobre a caminhada B (mais ou menos passos? distância maior ou menor)? Explique.',
        rows: 3,
      },
      {
        id: 'q3-efeito-parametro',
        title: 'Questão 3 — O que muda ao olhar mais vizinhos?',
        prompt:
          'Em uma atividade com comidas separadas por doçura e acidez, o computador olha os exemplos vizinhos mais próximos para classificar uma comida nova. Se ele passar a olhar 5 vizinhos em vez de apenas 1 vizinho, a categoria escolhida pode mudar? Explique por quê.',
        rows: 3,
      },
      {
        id: 'q4-limites-decisao',
        title: 'Questão 4 — Por que uma linha automática pode errar?',
        prompt:
          'Em uma atividade com dois tipos de sementes, o computador desenhou uma linha reta para separar os dois grupos automaticamente. Por que uma semente nova pode acabar sendo colocada no grupo errado, mesmo com a tela mostrando uma decisão? Explique.',
        rows: 3,
      },
    ],
  },
  'regressao-linear': {
    moduleId: 'regressao-linear',
    lessonTitle: 'Encontro 2: Regressão linear — Registro guiado',
    situation:
      'Cenário: quantidade de passos e distância percorrida. Siga a ordem abaixo: primeiro responda à Pergunta 1 SEM mexer nos controles; depois teste na tela e responda às Perguntas 2 e 3.',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Sua previsão (ANTES de mexer no controle acima)',
        prompt:
          'Olhe o gráfico acima sem alterar nada ainda. Se você aumentar a inclinação da reta, você acha que a distância prevista para 20 passos vai aumentar, diminuir ou continuar igual? Escreva sua escolha e explique em uma frase por quê.',
        rows: 3,
      },
      {
        id: 'q2-observo',
        title: '2. O que você viu (DEPOIS de mexer no controle)',
        prompt:
          'Agora aumente a inclinação da reta no simulador e observe a linha e os erros. O que aconteceu com a previsão para 20 passos? O resultado confirmou ou contrariou o que você previu na Pergunta 1?',
        rows: 3,
      },
      {
        id: 'q3-formativa',
        title: '3. Pensando nos limites da reta',
        prompt:
          'Se um ponto real da tabela ficar muito longe da reta, o que isso mostra sobre o erro da previsão naquele ponto? A reta consegue acertar exatamente todos os casos? Explique.',
        rows: 3,
      },
    ],
  },
  svm: {
    moduleId: 'svm',
    lessonTitle: 'Encontro 3: Máquina de vetores de suporte (SVM) — Registro guiado',
    situation:
      'Cenário: sementes de duas classes separadas por uma linha (fronteira) e uma faixa de segurança ao redor dela (margem). Responda à Pergunta 1 antes de mover a linha na tela.',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Sua previsão (ANTES de mover a linha separadora)',
        prompt:
          'Sem mexer no gráfico ainda: se você empurrar a linha separadora para bem perto de um dos grupos de sementes, a faixa de segurança (margem) vai ficar mais larga ou mais estreita? Explique.',
        rows: 3,
      },
      {
        id: 'q2-observo',
        title: '2. O que você viu (DEPOIS de mover a linha)',
        prompt:
          'Agora mova a linha aproximando-a de um dos grupos. O que aconteceu com a largura da faixa de segurança e com a classificação de uma semente nova perto da divisão?',
        rows: 3,
      },
      {
        id: 'q3-formativa',
        title: '3. Comparando com a aula passada',
        prompt:
          'Na Aula 2 (Regressão Linear), a reta servia para prever um número. Aqui na SVM, para que serve a linha separadora? Qual é a diferença entre as duas tarefas?',
        rows: 3,
      },
    ],
  },
  knn: {
    moduleId: 'knn',
    lessonTitle: 'Encontro 4: k-vizinhos mais próximos (k-NN) — Registro guiado',
    situation:
      'Cenário: comidas fictícias descritas por doçura e acidez, classificadas pela votação dos vizinhos mais próximos. Responda à Pergunta 1 antes de alterar o valor de k na tela.',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Sua previsão (ANTES de mudar o número de vizinhos k)',
        prompt:
          'Sem mexer no controle ainda: se você aumentar o número de vizinhos (k) de 1 para 5 ou 7, você acha que a categoria escolhida para a comida nova vai continuar igual ou pode mudar? Explique por quê.',
        rows: 3,
      },
      {
        id: 'q2-observo',
        title: '2. O que você viu (DEPOIS de mudar o valor de k)',
        prompt:
          'Agora aumente o valor de k no simulador e observe quais pontos passam a votar. Quais pontos novos entraram na votação e o que aconteceu com a categoria escolhida? Isso confirmou sua previsão da Pergunta 1?',
        rows: 3,
      },
      {
        id: 'q3-formativa',
        title: '3. O papel da distância',
        prompt:
          'Por que o k-NN olha primeiro os exemplos mais próximos da comida nova em vez de usar todos os pontos do gráfico ao mesmo tempo? Explique.',
        rows: 3,
      },
    ],
  },
  'arvore-decisao': {
    moduleId: 'arvore-decisao',
    lessonTitle: 'Encontro 5: Árvore de decisão — Registro guiado',
    situation:
      'Cenário: objetos descritos por largura e altura, classificados por perguntas condicionais em sequência ("se... então..."). Responda à Pergunta 1 antes de alterar os controles.',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Sua previsão (ANTES de alterar a árvore)',
        prompt:
          'Olhe as perguntas ("se... então...") da árvore na tela sem mexer ainda. Se você mudar a profundidade ou uma condição da árvore, o objeto de teste vai continuar indo para a mesma categoria ou pode mudar de caminho? Explique.',
        rows: 3,
      },
      {
        id: 'q2-observo',
        title: '2. O que você viu (DEPOIS de testar na tela)',
        prompt:
          'Agora altere o controle da árvore e siga o caminho destacado até a decisão final. Qual pergunta mudou o caminho ou a categoria do objeto?',
        rows: 3,
      },
      {
        id: 'q3-formativa',
        title: '3. Quando muitas regras atrapalham',
        prompt:
          'Se criarmos regras demais e muito específicas só para acertar os objetos já vistos na tela, o que pode acontecer quando aparecer um objeto novo um pouco diferente? Explique.',
        rows: 3,
      },
    ],
  },
  kmeans: {
    moduleId: 'kmeans',
    lessonTitle: 'Encontro 6: Agrupamento k-means — Registro guiado',
    situation:
      'Cenário: comidas fictícias descritas por doçura e acidez, agora SEM categorias prontas, para formar grupos por proximidade aos centros (centroides). Responda à Pergunta 1 antes de alterar o número de grupos.',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Sua previsão (ANTES de alterar o número de grupos)',
        prompt:
          'Sem mexer no controle ainda: se você pedir para o sistema formar 3 grupos em vez de 2, o que você acha que vai acontecer com a posição dos centros (centroides) e com os pontos perto das bordas? Explique.',
        rows: 3,
      },
      {
        id: 'q2-observo',
        title: '2. O que você viu (DEPOIS de atualizar os grupos)',
        prompt:
          'Agora mude o número de grupos e clique para atualizar os centros na tela. Como os centros se moveram e quais pontos trocaram de grupo? Isso confirmou sua previsão da Pergunta 1?',
        rows: 3,
      },
      {
        id: 'q3-formativa',
        title: '3. Classificar vs. Agrupar',
        prompt:
          'Qual é a principal diferença entre o que fizemos no k-NN (Aula 4) e o que fizemos hoje no k-means, observando se os dados já vêm ou não com categorias prontas?',
        rows: 3,
      },
    ],
  },
  'regressao-logistica': {
    moduleId: 'regressao-logistica',
    lessonTitle: 'Exploração complementar: probabilidade e limiar de decisão',
    situation:
      'Uma curva em S transforma a entrada em uma probabilidade estimada entre 0% e 100%, e o limiar de corte define quando o modelo escolhe a classe B.',
    questions: [
      {
        id: 'q1-limiar',
        title: '1. Sua previsão sobre o limiar de decisão',
        prompt:
          'Se você alterar apenas o limiar de decisão (mantendo a curva parada), o que muda na tela: a chance estimada em porcentagem ou apenas a classe escolhida? Explique.',
        rows: 3,
      },
      {
        id: 'q2-sobreposicao',
        title: '2. Limites da decisão automática',
        prompt:
          'Por que acertar os exemplos conhecidos na tela não garante acerto em casos novos próximos da fronteira? Explique.',
        rows: 3,
      },
    ],
  },
};
