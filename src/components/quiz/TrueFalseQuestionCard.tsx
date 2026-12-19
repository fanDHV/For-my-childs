import { AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { TrueFalseQuestion } from '../../types/quiz';
import { QuestionDataTable } from './QuestionDataTable';
import { QuestionImage } from './QuestionImage';

interface TrueFalseQuestionCardProps {
  question: TrueFalseQuestion;
  questionNumber: number;
  selectedStatements: Record<string, boolean>;
  isReviewMode?: boolean;
  onSelectStatement?: (statementId: string, value: boolean) => void;
}

export function TrueFalseQuestionCard({
  question,
  questionNumber,
  selectedStatements,
  isReviewMode = false,
  onSelectStatement,
}: TrueFalseQuestionCardProps) {
  const isPendingConfirmation = Boolean(question.requiresTeacherConfirmation);

  const answeredCount = question.statements.filter(
    (s) => typeof selectedStatements[s.id] === 'boolean'
  ).length;
  const allAnswered = answeredCount === question.statements.length;

  const correctCount = question.statements.filter(
    (s) => selectedStatements[s.id] === s.isTrue
  ).length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-700">
            {question.sectionLabel ? `${question.sectionLabel} · ` : ''}Câu{' '}
            {questionNumber} · Đúng / Sai ({question.statements.length} ý)
          </span>
          {isPendingConfirmation ? (
            <span className="font-medium text-amber-700">
              Cần giáo viên xác nhận đáp án
            </span>
          ) : question.isSample ? (
            <span>Câu hỏi mẫu thử nghiệm</span>
          ) : null}
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug whitespace-pre-line">
          {question.prompt}
        </h3>

        {question.imageUrl ? (
          <QuestionImage
            key={question.id}
            src={question.imageUrl}
            alt={question.imageAlt ?? `Sơ đồ minh họa câu ${questionNumber}`}
            caption={question.imageCaption}
          />
        ) : null}

        {question.referenceTable ? (
          <div className="pt-2">
            <QuestionDataTable table={question.referenceTable} />
          </div>
        ) : null}
      </div>

      <div className="space-y-4">
        {question.statements.map((statement) => {
          const studentChoice = selectedStatements[statement.id];
          const hasChosen = typeof studentChoice === 'boolean';
          const showStatementFeedback = hasChosen || isReviewMode;
          const isStatementCorrect =
            !isPendingConfirmation &&
            hasChosen &&
            studentChoice === statement.isTrue;

          let cardBorder = 'border-slate-200 bg-slate-50/40';
          if (showStatementFeedback) {
            if (isPendingConfirmation) {
              cardBorder = hasChosen
                ? 'border-amber-300 bg-amber-50/40'
                : 'border-slate-200 bg-slate-50/40';
            } else {
              cardBorder = isStatementCorrect
                ? 'border-emerald-300 bg-emerald-50/40'
                : 'border-rose-300 bg-rose-50/40';
            }
          }

          return (
            <div
              key={statement.id}
              className={`rounded-xl border p-4 sm:p-5 space-y-3 transition-colors ${cardBorder}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                    {statement.label}
                  </span>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
                    {statement.text}
                  </p>
                </div>

                <div
                  className="flex items-center gap-2 shrink-0 self-end sm:self-center"
                  role="group"
                  aria-label={`Chọn Đúng hoặc Sai cho ý ${statement.label}`}
                >
                  <button
                    type="button"
                    disabled={showStatementFeedback}
                    aria-pressed={studentChoice === true}
                    onClick={() => onSelectStatement?.(statement.id, true)}
                    className={`px-4 py-2 min-h-[42px] rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                      studentChoice === true
                        ? isPendingConfirmation
                          ? 'bg-amber-600 border-amber-600 text-white'
                          : 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    } ${showStatementFeedback ? 'cursor-default opacity-90' : 'cursor-pointer'}`}
                  >
                    Đúng
                  </button>
                  <button
                    type="button"
                    disabled={showStatementFeedback}
                    aria-pressed={studentChoice === false}
                    onClick={() => onSelectStatement?.(statement.id, false)}
                    className={`px-4 py-2 min-h-[42px] rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                      studentChoice === false
                        ? isPendingConfirmation
                          ? 'bg-amber-700 border-amber-700 text-white'
                          : 'bg-slate-900 border-slate-900 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    } ${showStatementFeedback ? 'cursor-default opacity-90' : 'cursor-pointer'}`}
                  >
                    Sai
                  </button>
                </div>
              </div>

              {showStatementFeedback ? (
                <div className="pt-2 border-t border-slate-200/70 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                    {isPendingConfirmation ? (
                      <>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800">
                          <AlertCircle className="w-4 h-4" aria-hidden="true" />
                          <span>
                            Ý {statement.label}:{' '}
                            {hasChosen
                              ? `Em đã chọn ${studentChoice ? 'Đúng' : 'Sai'}`
                              : 'Chưa chọn'}
                          </span>
                        </span>
                        <span className="text-xs font-medium text-amber-800">
                          Tham khảo dự kiến:{' '}
                          <strong>{statement.isTrue ? 'Đúng' : 'Sai'}</strong>{' '}
                          (chờ GV xác nhận)
                        </span>
                      </>
                    ) : (
                      <>
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${
                            isStatementCorrect
                              ? 'text-emerald-700'
                              : 'text-rose-700'
                          }`}
                        >
                          {isStatementCorrect ? (
                            <>
                              <CheckCircle2
                                className="w-4 h-4"
                                aria-hidden="true"
                              />
                              <span>Ý {statement.label}: Chính xác</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4" aria-hidden="true" />
                              <span>
                                Ý {statement.label}:{' '}
                                {hasChosen ? 'Chưa đúng' : 'Chưa trả lời'}
                              </span>
                            </>
                          )}
                        </span>

                        <span className="text-xs font-medium text-slate-600">
                          Đáp án đúng:{' '}
                          <strong className="text-slate-900">
                            {statement.isTrue ? 'Đúng' : 'Sai'}
                          </strong>
                        </span>
                      </>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {statement.explanation}
                  </p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {!allAnswered && !isReviewMode ? (
        <p className="text-xs sm:text-sm text-slate-500 tabular-nums pt-1">
          {isPendingConfirmation
            ? `Đã chọn ${answeredCount}/${question.statements.length} ý · Câu này chờ giáo viên xác nhận đáp án (hệ thống ghi nhận lựa chọn và không chấm điểm tự động).`
            : `Đã chọn ${answeredCount}/${question.statements.length} ý · Chọn Đúng hoặc Sai cho từng phát biểu để xem kết quả và giải thích ngay.`}
        </p>
      ) : null}

      {allAnswered || isReviewMode ? (
        isPendingConfirmation ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-900">
              <AlertCircle
                className="w-5 h-5 text-amber-700 shrink-0"
                aria-hidden="true"
              />
              <span>Câu hỏi chờ giáo viên xác nhận (Không chấm tự động)</span>
            </div>
            {question.reviewNote ? (
              <p className="text-sm text-amber-900 leading-relaxed">
                {question.reviewNote}
              </p>
            ) : null}
            <div className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed pt-1">
              <Info
                className="w-4 h-4 text-slate-500 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>{question.explanation}</p>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <div className="flex items-start gap-2 text-slate-700">
              <Info
                className="w-4 h-4 text-slate-500 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{question.explanation}</span>
            </div>
            <span className="font-mono tabular-nums font-semibold text-slate-900 shrink-0">
              Đúng {correctCount}/{question.statements.length} ý
            </span>
          </div>
        )
      ) : null}
    </div>
  );
}
