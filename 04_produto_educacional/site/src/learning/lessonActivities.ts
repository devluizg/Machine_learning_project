import type { LessonActivitySpec } from './LessonActivitySheet';

export const lessonActivities: Record<string, LessonActivitySpec> = {
  'diagnostico-inicial': {
    moduleId: 'diagnostico-inicial',
    lessonTitle: 'Encontro 1: Instrumento de diagnóstico inicial (Apêndice A)',
    situation:
      'Responda com as suas palavras. O interesse está na explicação do raciocínio, não em acertar uma resposta pronta. Este instrumento não compõe a avaliação escolar.',
    questions: [
      {
        id: 'q1-origem-finalidade',
        title: 'Questão 1 — Origem dos dados e finalidade da tarefa',
        prompt:
          'A turma registrou a quantidade de passos dados e a distância percorrida em uma caminhada curta. De onde vêm esses números e para que eles servem em uma tarefa que pede uma previsão? Explique a relação entre os dados e a resposta esperada.',
        rows: 3,
      },
      {
        id: 'q2-leitura-visual',
        title: 'Questão 2 — Leitura de representações visuais',
        prompt:
          'Considere uma tabela com duas colunas: quantidade de passos e distância percorrida. No gráfico desses mesmos pares, um ponto aparece mais à direita e mais acima que outro. O que essa posição permite dizer sobre as duas medidas? Justifique.',
        rows: 3,
      },
      {
        id: 'q3-efeito-parametro',
        title: 'Questão 3 — Efeito previsto ao alterar dado ou parâmetro',
        prompt:
          'Em uma atividade com comidas fictícias descritas pela doçura e pela acidez, o que você espera que aconteça com a classe atribuída a uma comida quando se aumenta o número de vizinhos considerados? Explique por quê.',
        rows: 3,
      },
      {
        id: 'q4-limites-decisao',
        title: 'Questão 4 — Limites das decisões automáticas',
        prompt:
          'Em uma atividade com medidas simuladas de sementes de duas classes, uma linha separa os grupos automaticamente. Por que uma semente nova pode ser colocada no grupo errado mesmo com a tela mostrando uma decisão? Explique.',
        rows: 3,
      },
    ],
  },
  'regressao-linear': {
    moduleId: 'regressao-linear',
    lessonTitle: 'Encontro 2: Regressão linear — Registro curto 1 (Prever, Observar e Explicar)',
    situation:
      'Cenário: quantidade de passos e distância percorrida; na aula, a turma construiu coletivamente a tabela com medidas de objetos da sala. Escreva a previsão antes de mexer nos controles e a explicação depois de explorar a tela.',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Previsão (antes de mexer no controle)',
        prompt: 'Antes de alterar o controle de inclinação da reta, prevejo que:',
        rows: 3,
      },
      {
        id: 'q2-observo',
        title: '2. Explicação (depois de explorar a tela)',
        prompt: 'Depois de explorar o gráfico e comparar a reta com os valores observados, observo que:',
        rows: 3,
      },
      {
        id: 'q3-formativa',
        title: '3. Questão formativa para debate',
        prompt: 'Se um ponto se afasta da reta, o que isso muda na previsão e no erro? Explique.',
        rows: 3,
      },
    ],
  },
  svm: {
    moduleId: 'svm',
    lessonTitle: 'Encontro 3: Máquina de vetores de suporte (SVM) — Roteiro formativo',
    situation:
      'Cenário: medidas simuladas de sementes de duas classes separadas por uma linha (fronteira) e uma faixa de segurança ao redor dela (margem).',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Previsão (antes de mover a linha separadora)',
        prompt: 'Antes de aproximar a linha separadora de uma das classes, prevejo que a faixa de segurança (margem):',
        rows: 3,
      },
      {
        id: 'q2-formativa',
        title: '2. Questão formativa da plataforma',
        prompt:
          'Ao aproximar a linha de uma classe, o que acontece com a faixa de segurança e com a decisão sobre uma semente nova? Explique.',
        rows: 3,
      },
    ],
  },
  knn: {
    moduleId: 'knn',
    lessonTitle: 'Encontro 4: k-vizinhos mais próximos (k-NN) — Registro curto 2',
    situation:
      'Cenário: comidas fictícias descritas pela doçura e pela acidez, com classificação a partir da distância entre os pontos e do número de vizinhos (k). Escreva a previsão antes de mexer nos controles e a explicação depois de explorar a tela.',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Previsão (antes de alterar o número de vizinhos)',
        prompt: 'Antes de alterar o controle do número de vizinhos (k), prevejo que:',
        rows: 3,
      },
      {
        id: 'q2-observo',
        title: '2. Explicação (depois de explorar a tela)',
        prompt: 'Depois de explorar a votação dos vizinhos mais próximos, observo que:',
        rows: 3,
      },
      {
        id: 'q3-formativa',
        title: '3. Questão formativa para debate',
        prompt: 'Ao aumentar o número de vizinhos, quais pontos passam a influenciar a decisão? Explique a mudança.',
        rows: 3,
      },
    ],
  },
  'arvore-decisao': {
    moduleId: 'arvore-decisao',
    lessonTitle: 'Encontro 5: Árvore de decisão — Roteiro formativo',
    situation:
      'Cenário: objetos descritos pela largura e pela altura, classificados por uma sequência de perguntas condicionais simples ("se... então...").',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Previsão (antes de alterar uma condição)',
        prompt: 'Antes de mudar o valor de uma pergunta ("se... então...") na árvore, prevejo que o caminho do objeto:',
        rows: 3,
      },
      {
        id: 'q2-formativa',
        title: '2. Questão formativa da plataforma',
        prompt:
          'Se uma condição da sequência mudar, para onde vai o objeto? Por que regras rígidas demais podem falhar em um objeto novo? Justifique.',
        rows: 3,
      },
    ],
  },
  kmeans: {
    moduleId: 'kmeans',
    lessonTitle: 'Encontro 6: Agrupamento k-means — Registro curto 3',
    situation:
      'Cenário: o mesmo par de comidas fictícias (doçura e acidez), agora sem categoria prévia, usado para formar grupos por proximidade aos centros (centroides). Escreva a previsão antes de mexer nos controles e a explicação depois de explorar a tela.',
    questions: [
      {
        id: 'q1-prevejo',
        title: '1. Previsão (antes de alterar o controle)',
        prompt: 'Antes de alterar o controle de formação de grupos, prevejo que:',
        rows: 3,
      },
      {
        id: 'q2-observo',
        title: '2. Explicação (depois de explorar a tela)',
        prompt: 'Depois de explorar a movimentação dos centros e a formação dos grupos, observo que:',
        rows: 3,
      },
      {
        id: 'q3-formativa',
        title: '3. Questão formativa para debate',
        prompt:
          'O que muda nos grupos quando se pede outro número de grupos? Qual a diferença entre escolher uma classe conhecida e formar um grupo sem rótulo?',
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
        title: '1. Previsão sobre o limiar de decisão',
        prompt: 'Quando você altera apenas o limiar de decisão, o que muda na escolha da classe?',
        rows: 3,
      },
      {
        id: 'q2-sobreposicao',
        title: '2. Limites da decisão automática',
        prompt: 'Por que acertar os exemplos conhecidos não garante acerto em casos novos próximos da fronteira?',
        rows: 3,
      },
    ],
  },
};
