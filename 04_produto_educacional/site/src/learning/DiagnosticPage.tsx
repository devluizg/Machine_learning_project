import { LessonActivitySheet } from './LessonActivitySheet';
import { lessonActivities } from './lessonActivities';

const diagnosticTableRows = [
  { caminhada: 'Caminhada 1', passos: 10, distancia: '7 m' },
  { caminhada: 'Caminhada 2', passos: 15, distancia: '11 m' },
  { caminhada: 'Caminhada 3', passos: 20, distancia: '14 m' },
  { caminhada: 'Caminhada 4', passos: 25, distancia: '18 m' },
] as const;

export function DiagnosticPage() {
  const spec = lessonActivities['diagnostico-inicial']!;

  return (
    <div className="module-page">
      <section className="module-hero">
        <div className="module-topline">
          <a className="back-link" href="#/">← Voltar ao início</a>
          <span className="pill-badge">Encontro 1 · Diagnóstico inicial</span>
        </div>
        <div className="module-hero-body">
          <span className="section-number">DIAGNÓSTICO INICIAL · ENCONTRO 1 (APÊNDICE A)</span>
          <h1>Ideias iniciais sobre dados, gráficos e decisões</h1>
          <p>
            Responda com as suas palavras. O interesse está na explicação do raciocínio, não em acertar uma resposta
            pronta. Este instrumento <strong>não compõe a avaliação escolar</strong> e <strong>não gera nota</strong>.
          </p>
        </div>
      </section>

      <div className="module-content">
        <section className="worked-card" aria-label="Tabela de apoio para as Questões 1 e 2">
          <span className="section-number">DADOS DE APOIO · QUESTÕES 1 E 2</span>
          <h3>Registro de uma caminhada curta da turma</h3>
          <p>
            Considere a tabela abaixo com duas colunas — quantidade de passos dados e distância percorrida — para
            apoiar suas respostas nas Questões 1 e 2.
          </p>
          <div className="table-scroll">
            <table className="activity-fill-table">
              <thead>
                <tr>
                  <th>Registro</th>
                  <th>Quantidade de passos</th>
                  <th>Distância percorrida</th>
                </tr>
              </thead>
              <tbody>
                {diagnosticTableRows.map((row) => (
                  <tr key={row.caminhada}>
                    <td className="activity-table-label">{row.caminhada}</td>
                    <td>{row.passos}</td>
                    <td>{row.distancia}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <LessonActivitySheet spec={spec} />
      </div>
    </div>
  );
}
