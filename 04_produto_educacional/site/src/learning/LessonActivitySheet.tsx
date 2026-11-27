import { useState } from 'react';

export interface TableQuestionSpec {
  columns: readonly string[];
  rows: readonly {
    id: string;
    label: string;
    placeholder?: string;
  }[];
}

export interface ActivityQuestion {
  id: string;
  title: string;
  prompt: string;
  rows?: number;
  table?: TableQuestionSpec;
}

export interface LessonActivitySpec {
  moduleId: string;
  lessonTitle: string;
  situation: string;
  questions: readonly ActivityQuestion[];
}

function cellKey(questionId: string, rowId: string, colIndex: number): string {
  return `${questionId}__${rowId}__c${colIndex}`;
}

function formatQuestionAnswer(q: ActivityQuestion, answers: Record<string, string>): string {
  if (!q.table) {
    return (answers[q.id] ?? '').trim();
  }
  const valueCols = q.table.columns.slice(1);
  const formattedRows = q.table.rows.map((row) => {
    const colsText = valueCols
      .map((colName, idx) => {
        const val = (answers[cellKey(q.id, row.id, idx)] ?? '').trim() || '(em branco)';
        return valueCols.length === 1 ? val : `${colName}: ${val}`;
      })
      .join(' | ');
    return `${row.label}: ${colsText}`;
  });
  return formattedRows.join('\n');
}

function isQuestionAnswered(q: ActivityQuestion, answers: Record<string, string>): boolean {
  if (!q.table) {
    return (answers[q.id] ?? '').trim().length > 0;
  }
  const valueColCount = q.table.columns.length - 1;
  return q.table.rows.some((row) =>
    Array.from({ length: valueColCount }, (_, idx) => (answers[cellKey(q.id, row.id, idx)] ?? '').trim().length > 0).some(Boolean),
  );
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function LessonActivitySheet({ spec }: { spec: LessonActivitySpec }) {
  // Em conformidade com o protocolo ético (CEP/ICS-UFPA), a plataforma não
  // persiste respostas nem dados pessoais e não envia informações a servidores externos.
  const [participantCode, setParticipantCode] = useState<string>('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [confirmClear, setConfirmClear] = useState(false);

  const handleAnswerChange = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
    setConfirmClear(false);
  };

  const handleDownloadTxt = () => {
    const codeLabel = participantCode.trim() || 'sem-codigo';
    const dateStr = new Date().toLocaleDateString('pt-BR');
    const lines: string[] = [
      `============================================================`,
      `RASCUNHO FORMATIVO — ${spec.lessonTitle}`,
      `============================================================`,
      `Código do participante: ${codeLabel}`,
      `Data: ${dateStr}`,
      ``,
      `Situação-problema:`,
      spec.situation,
      ``,
    ];

    spec.questions.forEach((q) => {
      lines.push(`--- ${q.title} ---`);
      lines.push(`Pergunta: ${q.prompt}`);
      lines.push(`Resposta:\n${formatQuestionAnswer(q, answers) || '(em branco)'}`);
      lines.push(``);
    });

    const safeCode = codeLabel.toLowerCase().replace(/[^a-z0-9_-]+/g, '_');
    triggerDownload(
      `rascunho_${spec.moduleId}_${safeCode}.txt`,
      lines.join('\n'),
      'text/plain;charset=utf-8',
    );
  };

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setAnswers({});
    setParticipantCode('');
    setConfirmClear(false);
  };

  const answeredCount = spec.questions.filter((q) => isQuestionAnswered(q, answers)).length;

  return (
    <section className="activity-sheet-card" aria-label={`Atividade da aula: ${spec.lessonTitle}`}>
      <div className="activity-sheet-head">
        <div>
          <span className="section-number">05 / ROTEIRO FORMATIVO (PREVER — OBSERVAR — EXPLICAR)</span>
          <h3>{spec.lessonTitle}</h3>
        </div>
        <div className="activity-participant-box">
          <label htmlFor={`participant-code-${spec.moduleId}`}>Código do participante (opcional)</label>
          <input
            id={`participant-code-${spec.moduleId}`}
            onChange={(e) => setParticipantCode(e.target.value)}
            placeholder="Ex.: E01 (não digite seu nome)"
            type="text"
            value={participantCode}
          />
        </div>
      </div>

      <p className="activity-situation">
        <strong>Situação:</strong> {spec.situation}
      </p>

      <div className="activity-questions-grid">
        {spec.questions.map((q) => (
          <div className="activity-question-item" key={q.id}>
            <div className="activity-question-header">
              <strong>{q.title}</strong>
              <span>{q.prompt}</span>
            </div>
            {q.table ? (
              <div className="table-scroll">
                <table className="activity-fill-table">
                  <thead>
                    <tr>
                      {q.table.columns.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {q.table.rows.map((row) => (
                      <tr key={row.id}>
                        <td className="activity-table-label">{row.label}</td>
                        {q.table!.columns.slice(1).map((colName, colIdx) => {
                          const key = cellKey(q.id, row.id, colIdx);
                          return (
                            <td key={key}>
                              <input
                                aria-label={`${row.label} — ${colName}`}
                                onChange={(e) => handleAnswerChange(key, e.target.value)}
                                placeholder={row.placeholder ?? 'Digite aqui...'}
                                type="text"
                                value={answers[key] ?? ''}
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <textarea
                aria-label={q.title}
                id={`q-${spec.moduleId}-${q.id}`}
                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                placeholder="Rascunhe aqui sua hipótese ou registre diretamente na folha em papel..."
                rows={q.rows ?? 3}
                value={answers[q.id] ?? ''}
              />
            )}
          </div>
        ))}
      </div>

      <div className="activity-sheet-footer">
        <div className="activity-status">
          <span>
            {answeredCount}/{spec.questions.length} item(ns) rascunhado(s) · Uso formativo em tela
          </span>
          <small>
            Privacidade e Ética (CEP/UFPA): nenhuma resposta digitada aqui fica salva ou é enviada pela internet. Os
            registros da pesquisa são entregues em papel ao professor.
          </small>
        </div>
        <div className="activity-actions">
          <button className="primary-button" onClick={() => window.print()} type="button">
            Imprimir folha
          </button>
          <button className="step-button" onClick={handleDownloadTxt} type="button">
            Baixar rascunho (.txt)
          </button>
          <button className="reset-button" onClick={handleClear} type="button">
            {confirmClear ? 'Confirmar limpeza' : 'Limpar tela'}
          </button>
        </div>
      </div>
    </section>
  );
}
