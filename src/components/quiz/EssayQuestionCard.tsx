import { AlertCircle, CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import {
  EssayQuestion,
  EssaySelfRating,
  EssayTableData,
} from '../../types/quiz';
import { ElectricalDiagramPreview } from './ElectricalDiagramPreview';
import { PhysicsDiagramPreview } from './PhysicsDiagramPreview';

interface EssayQuestionCardProps {
  question: EssayQuestion;
  questionNumber: number;
  answerText: string;
  selfRating: EssaySelfRating;
  isRevealed: boolean;
  isReviewMode?: boolean;
  onChangeText?: (text: string) => void;
  onChangeSelfRating?: (rating: EssaySelfRating) => void;
  onRevealAnswer?: () => void;
}

function EssayDataTable({ table }: { table: EssayTableData }) {
  return (
    <div className="space-y-2">
      {table.title ? (
        <div className="text-xs font-semibold text-slate-700">
          {table.title}
        </div>
      ) : null}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-xs sm:text-sm border-collapse">
          <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
            <tr>
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  scope="col"
                  className="px-3.5 py-2.5 font-semibold whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-800">
            {table.rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-slate-50/50">
                {row.map((cell, cellIdx) => (
                  <td
                    key={cellIdx}
                    className={`px-3.5 py-2.5 ${
                      cellIdx >= 2 ? 'tabular-nums' : ''
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          {table.totalRow ? (
            <tfoot className="bg-amber-50/70 border-t border-amber-200 font-bold text-slate-900">
              <tr>
                {table.totalRow.map((cell, idx) => (
                  <td key={idx} className="px-3.5 py-2.5 tabular-nums">
                    {cell}
                  </td>
                ))}
              </tr>
            </tfoot>
          ) : null}
        </table>
      </div>
      {table.note ? (
        <p className="text-xs text-slate-600 leading-relaxed">{table.note}</p>
      ) : null}
    </div>
  );
}

export function EssayQuestionCard({
  question,
  questionNumber,
  answerText,
  selfRating,
  isRevealed,
  isReviewMode = false,
  onChangeText,
  onChangeSelfRating,
  onRevealAnswer,
}: EssayQuestionCardProps) {
  const showReference = isRevealed || isReviewMode;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-700">
            {question.sectionLabel ? `${question.sectionLabel} · ` : ''}Câu{' '}
            {questionNumber} · Tự luận
          </span>
          {question.requiresTeacherConfirmation ? (
            <span className="font-medium text-amber-700">
              Cần giáo viên xác nhận quy ước khối lượng
            </span>
          ) : question.isSample ? (
            <span>Câu hỏi mẫu thử nghiệm</span>
          ) : null}
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug whitespace-pre-line">
          {question.prompt}
        </h3>

        {question.referenceTable ? (
          <div className="pt-2">
            <EssayDataTable table={question.referenceTable} />
          </div>
        ) : null}
      </div>

      <div className="space-y-2">
        <label
          htmlFor={`essay-input-${question.id}`}
          className="block text-sm font-medium text-slate-700"
        >
          Bài làm của em
        </label>

        {isReviewMode ? (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:text-base text-slate-800 whitespace-pre-wrap leading-relaxed">
            {answerText.trim() ? (
              answerText
            ) : (
              <span className="text-slate-400 italic">
                Em chưa nhập câu trả lời cho câu hỏi này.
              </span>
            )}
          </div>
        ) : (
          <textarea
            id={`essay-input-${question.id}`}
            rows={5}
            value={answerText}
            onChange={(e) => onChangeText?.(e.target.value)}
            placeholder="Nhập câu trả lời của em tại đây..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 leading-relaxed"
          />
        )}
      </div>

      {!isReviewMode && !showReference ? (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs sm:text-sm text-slate-500">
            Hãy tự viết câu trả lời trước, sau đó xem đáp án gợi ý để đối chiếu.
          </span>
          <button
            type="button"
            onClick={onRevealAnswer}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            <span>Xem đáp án gợi ý</span>
          </button>
        </div>
      ) : null}

      {showReference ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5 space-y-4">
          {question.requiresTeacherConfirmation && question.reviewNote ? (
            <div className="rounded-lg border border-amber-300 bg-amber-100/70 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950">
              <AlertCircle
                className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <div className="font-bold">Lưu ý cần giáo viên xác nhận</div>
                <p className="leading-relaxed">{question.reviewNote}</p>
              </div>
            </div>
          ) : null}

          <div className="space-y-1.5">
            <h4 className="text-sm font-bold text-slate-900">
              Đáp án tham khảo
            </h4>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line">
              {question.sampleAnswer}
            </p>
          </div>

          {question.diagramType === 'staircase_circuit' ||
          question.diagramType === 'board_circuit' ? (
            <ElectricalDiagramPreview type={question.diagramType} />
          ) : question.diagramType ? (
            <PhysicsDiagramPreview type={question.diagramType} />
          ) : null}

          {question.solutionTable ? (
            <div className="pt-1">
              <EssayDataTable table={question.solutionTable} />
            </div>
          ) : null}

          {question.keyPoints.length > 0 ? (
            <div className="space-y-1.5 pt-2 border-t border-amber-200/70">
              <h5 className="text-xs font-semibold uppercase tracking-wide text-amber-900">
                Các ý chính cần có
              </h5>
              <ul className="space-y-1 text-sm text-slate-700 list-disc pl-5">
                {question.keyPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="space-y-1 pt-2 border-t border-amber-200/70">
            <h5 className="text-xs font-semibold uppercase tracking-wide text-slate-600">
              Hướng dẫn giải &amp; Giải thích
            </h5>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {question.explanation}
            </p>
          </div>

          {!isReviewMode && onChangeSelfRating ? (
            <div className="pt-3 border-t border-amber-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-medium text-slate-700">
                Tự đánh giá bài làm của em:
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeSelfRating('mastered')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    selfRating === 'mastered'
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Đã nắm vững</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeSelfRating('review')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    selfRating === 'review'
                      ? 'bg-amber-600 border-amber-600 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Cần ôn lại</span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
