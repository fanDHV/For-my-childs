import { AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { MultipleChoiceQuestion } from '../../types/quiz';
import {
  isMultiSelectCorrect,
  isMultiSelectQuestion,
} from '../../utils/grading';
import { QuestionImage } from './QuestionImage';

interface MultipleChoiceQuestionCardProps {
  question: MultipleChoiceQuestion;
  questionNumber: number;
  selectedOptionId?: string;
  selectedOptionIds?: string[];
  isChecked?: boolean;
  isReviewMode?: boolean;
  onSelectOption?: (optionId: string) => void;
  onToggleOption?: (optionId: string) => void;
  onCheckAnswer?: () => void;
}

export function MultipleChoiceQuestionCard({
  question,
  questionNumber,
  selectedOptionId,
  selectedOptionIds = [],
  isChecked = false,
  isReviewMode = false,
  onSelectOption,
  onToggleOption,
  onCheckAnswer,
}: MultipleChoiceQuestionCardProps) {
  const isMultiSelect = isMultiSelectQuestion(question);
  const isPendingConfirmation =
    Boolean(question.requiresTeacherConfirmation) ||
    (!isMultiSelect && question.correctOptionId === null);
  const showFeedback = isMultiSelect
    ? Boolean(isChecked) || isReviewMode
    : Boolean(selectedOptionId) || isReviewMode;
  const isCorrect =
    !isPendingConfirmation &&
    (isMultiSelect
      ? isMultiSelectCorrect(selectedOptionIds, question.correctOptionIds)
      : selectedOptionId === question.correctOptionId);
  const isLocked = showFeedback;

  const correctLabels = isMultiSelect
    ? question.options
        .filter((opt) => question.correctOptionIds?.includes(opt.id))
        .map((opt) => opt.label)
        .join(', ')
    : '';

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-semibold text-slate-700">
            {question.sectionLabel ? `${question.sectionLabel} · ` : ''}Câu{' '}
            {questionNumber} ·{' '}
            {isMultiSelect
              ? 'Trắc nghiệm chọn nhiều đáp án'
              : 'Trắc nghiệm nhiều lựa chọn'}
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
            alt={question.imageAlt ?? `Hình minh họa câu ${questionNumber}`}
            caption={question.imageCaption}
          />
        ) : null}
      </div>

      <div
        className="space-y-3"
        role={isMultiSelect ? 'group' : 'radiogroup'}
        aria-label={`Các lựa chọn cho câu ${questionNumber}`}
      >
        {question.options.map((option) => {
          const isSelected = isMultiSelect
            ? selectedOptionIds.includes(option.id)
            : selectedOptionId === option.id;
          const isTargetCorrect =
            !isPendingConfirmation &&
            (isMultiSelect
              ? Boolean(question.correctOptionIds?.includes(option.id))
              : option.id === question.correctOptionId);

          let containerClass =
            'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70 text-slate-800';
          let labelClass = 'bg-slate-100 text-slate-700 border-slate-200';

          if (!showFeedback && isMultiSelect && isSelected) {
            containerClass =
              'border-emerald-500 bg-emerald-50/50 text-slate-900';
            labelClass = 'bg-emerald-600 text-white border-emerald-600';
          }

          if (showFeedback) {
            if (isPendingConfirmation) {
              if (isSelected) {
                containerClass =
                  'border-amber-500 bg-amber-50/70 text-slate-900';
                labelClass = 'bg-amber-600 text-white border-amber-600';
              } else {
                containerClass =
                  'border-slate-200 bg-slate-50/40 text-slate-600';
                labelClass = 'bg-slate-100 text-slate-500 border-slate-200';
              }
            } else if (isTargetCorrect) {
              containerClass =
                'border-emerald-500 bg-emerald-50/70 text-slate-900';
              labelClass = 'bg-emerald-600 text-white border-emerald-600';
            } else if (isSelected && !isTargetCorrect) {
              containerClass = 'border-rose-400 bg-rose-50/70 text-slate-900';
              labelClass = 'bg-rose-600 text-white border-rose-600';
            } else {
              containerClass =
                'border-slate-200 bg-slate-50/40 text-slate-500';
              labelClass = 'bg-slate-100 text-slate-400 border-slate-200';
            }
          }

          return (
            <button
              key={option.id}
              type="button"
              role={isMultiSelect ? 'checkbox' : 'radio'}
              aria-checked={isSelected}
              disabled={isLocked}
              onClick={() =>
                isMultiSelect
                  ? onToggleOption?.(option.id)
                  : onSelectOption?.(option.id)
              }
              className={`w-full text-left rounded-xl border p-4 flex items-center justify-between gap-4 transition-colors min-h-[52px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${containerClass} ${
                isLocked ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div className="flex items-start sm:items-center gap-3.5">
                <span
                  className={`w-8 h-8 rounded-lg border text-sm font-mono font-semibold flex items-center justify-center shrink-0 transition-colors ${labelClass}`}
                >
                  {option.label}
                </span>
                <span className="text-sm sm:text-base leading-relaxed">
                  {option.text}
                </span>
              </div>

              {!showFeedback && isMultiSelect && isSelected ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 shrink-0 whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Đã chọn</span>
                </span>
              ) : null}

              {showFeedback && isPendingConfirmation && isSelected ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 shrink-0 whitespace-nowrap">
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Em đã chọn</span>
                </span>
              ) : null}

              {showFeedback && !isPendingConfirmation && isTargetCorrect ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 shrink-0 whitespace-nowrap">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isMultiSelect && !isSelected
                      ? 'Đáp án đúng (Chưa chọn)'
                      : 'Đáp án đúng'}
                  </span>
                </span>
              ) : null}

              {showFeedback &&
              !isPendingConfirmation &&
              isSelected &&
              !isTargetCorrect ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 shrink-0 whitespace-nowrap">
                  <XCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Em đã chọn</span>
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {!showFeedback ? (
        isMultiSelect ? (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs sm:text-sm text-slate-500">
              Chọn tất cả các phương án đúng rồi nhấn Kiểm tra đáp án để xem
              kết quả và giải thích.
            </p>
            <button
              type="button"
              disabled={selectedOptionIds.length === 0}
              onClick={onCheckAnswer}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                selectedOptionIds.length === 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Kiểm tra đáp án</span>
            </button>
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-slate-500 pt-1">
            {isPendingConfirmation
              ? 'Câu này cần giáo viên xác nhận đáp án (hệ thống ghi nhận lựa chọn và không chấm điểm tự động).'
              : 'Chọn một đáp án để xem kết quả đúng/sai và giải thích ngay lập tức.'}
          </p>
        )
      ) : null}

      {showFeedback ? (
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
          <div
            className={`rounded-xl border p-4 sm:p-5 space-y-2 ${
              isCorrect
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-rose-50/70 border-rose-200'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-bold">
              {isCorrect ? (
                <>
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-emerald-800">
                    {isMultiSelect
                      ? `Chính xác (${correctLabels})`
                      : 'Chính xác'}
                  </span>
                </>
              ) : (
                <>
                  <XCircle
                    className="w-5 h-5 text-rose-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-rose-800">
                    {isMultiSelect
                      ? selectedOptionIds.length > 0
                        ? `Chưa chính xác (Đáp án đúng cần chọn đủ: ${correctLabels})`
                        : `Chưa trả lời (Đáp án đúng: ${correctLabels})`
                      : selectedOptionId
                        ? 'Chưa chính xác'
                        : 'Chưa trả lời'}
                  </span>
                </>
              )}
            </div>
            <div className="flex items-start gap-2 text-sm text-slate-700 leading-relaxed pt-1">
              <Info
                className="w-4 h-4 text-slate-500 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>{question.explanation}</p>
            </div>
            {question.reviewNote ? (
              <p className="text-xs text-slate-600 pt-1 border-t border-slate-200/70">
                Lưu ý: {question.reviewNote}
              </p>
            ) : null}
          </div>
        )
      ) : null}
    </div>
  );
}
