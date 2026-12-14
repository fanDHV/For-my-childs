import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { getGradeById } from '../../data/catalog';
import { getSubjectInfo, getTermInfoForUnit } from '../../data/quizRegistry';
import {
  QuizAnswersState,
  QuizGradingSummary,
  QuizQuestion,
  QuizUnit,
} from '../../types/quiz';
import {
  isMultiSelectCorrect,
  isMultiSelectQuestion,
} from '../../utils/grading';
import { EssayQuestionCard } from './EssayQuestionCard';
import { MultipleChoiceQuestionCard } from './MultipleChoiceQuestionCard';
import { TrueFalseQuestionCard } from './TrueFalseQuestionCard';

interface QuizResultViewProps {
  unit: QuizUnit;
  answers: QuizAnswersState;
  summary: QuizGradingSummary;
  onRestartQuiz: () => void;
  onBackSubject: () => void;
}

function hasIncorrectObjectiveItem(
  question: QuizQuestion,
  answers: QuizAnswersState
): boolean {
  if (question.type === 'multiple_choice') {
    if (isMultiSelectQuestion(question)) {
      if (question.requiresTeacherConfirmation) {
        return false;
      }
      return !isMultiSelectCorrect(
        answers.multipleSelect?.[question.id],
        question.correctOptionIds
      );
    }
    if (
      question.requiresTeacherConfirmation ||
      question.correctOptionId === null
    ) {
      return false;
    }
    return answers.multipleChoice[question.id] !== question.correctOptionId;
  }
  if (question.type === 'true_false') {
    if (question.requiresTeacherConfirmation) {
      return false;
    }
    const tfMap = answers.trueFalse[question.id] ?? {};
    return question.statements.some((st) => tfMap[st.id] !== st.isTrue);
  }
  return false;
}

export function QuizResultView({
  unit,
  answers,
  summary,
  onRestartQuiz,
  onBackSubject,
}: QuizResultViewProps) {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect'>('all');

  const grade = getGradeById(unit.gradeId);
  const subject = getSubjectInfo(unit.gradeId, unit.subjectId);
  const term = getTermInfoForUnit(unit);

  const visibleQuestions = unit.questions.filter((q) =>
    reviewFilter === 'all' ? true : hasIncorrectObjectiveItem(q, answers)
  );

  let encouragement = 'Em đã hoàn thành bài ôn tập. Hãy xem lại lời giải để nhớ kiến thức lâu hơn nhé.';
  if (summary.percentage >= 80) {
    encouragement = 'Kết quả rất tốt! Em đã nắm vững phần lớn các câu hỏi trong học phần này.';
  } else if (summary.percentage >= 50) {
    encouragement = 'Em đã đạt mức khá. Hãy xem kỹ các câu trả lời chưa đúng để củng cố thêm nhé.';
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackSubject}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Chọn học phần khác</span>
        </button>

        <button
          type="button"
          onClick={onRestartQuiz}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Làm lại bài này</span>
        </button>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="text-xs text-slate-500">
              <span>{grade?.name}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>{subject?.name}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>{term?.name}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span>Chế độ Luyện tập</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Kết quả bài ôn tập
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl">
              {encouragement}
            </p>
          </div>

          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-6 py-4 text-center shrink-0">
            <div className="text-xs font-semibold text-emerald-800">
              Tỷ lệ chính xác phần khách quan
            </div>
            <div className="text-4xl font-extrabold font-mono tabular-nums text-emerald-700 mt-1">
              {summary.percentage}%
            </div>
            <div className="text-xs font-mono tabular-nums text-emerald-800 mt-1">
              {summary.correctObjectiveItems}/{summary.totalObjectiveItems} ý đúng
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Số ý trả lời đúng</span>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
              {summary.correctObjectiveItems}
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              Trắc nghiệm: {summary.mcCorrectCount}/{summary.mcTotalCount} ·
              Đúng/Sai: {summary.tfCorrectStatements}/{summary.tfTotalStatements} ý
              {summary.pendingReviewCount > 0
                ? ` · ${summary.pendingReviewCount} câu chờ GV xác nhận`
                : ''}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
              <XCircle className="w-4 h-4" aria-hidden="true" />
              <span>Số ý chưa đúng / bỏ trống</span>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
              {summary.incorrectObjectiveItems + summary.unansweredObjectiveItems}
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              Sai: {summary.incorrectObjectiveItems} · Chưa chọn:{' '}
              {summary.unansweredObjectiveItems}
            </p>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-4 space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Phần Tự luận</span>
            </div>
            <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">
              {summary.essayAnsweredCount}/{summary.essayTotalCount}
            </div>
            <p className="text-xs text-slate-500">
              Đối chiếu với đáp án gợi ý bên dưới
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onRestartQuiz}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Làm lại bài ôn tập</span>
          </button>

          <button
            type="button"
            onClick={onBackSubject}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Về danh sách học phần</span>
          </button>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Xem lại chi tiết từng câu hỏi
            </h2>
            <p className="text-sm text-slate-600">
              So sánh bài làm của em với đáp án đúng và phần giải thích chi tiết.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Lọc câu hỏi khi xem lại"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={reviewFilter === 'all'}
              onClick={() => setReviewFilter('all')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                reviewFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tất cả ({unit.questions.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={reviewFilter === 'incorrect'}
              onClick={() => setReviewFilter('incorrect')}
              className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                reviewFilter === 'incorrect'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Câu cần xem lại
            </button>
          </div>
        </div>

        {visibleQuestions.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-sm text-slate-600">
            Tuyệt vời! Em không có câu trắc nghiệm hoặc Đúng/Sai nào bị sai trong
            bài làm này.
          </div>
        ) : (
          <div className="space-y-6">
            {visibleQuestions.map((question) => {
              const originalNumber =
                unit.questions.findIndex((q) => q.id === question.id) + 1;

              if (question.type === 'multiple_choice') {
                return (
                  <MultipleChoiceQuestionCard
                    key={question.id}
                    question={question}
                    questionNumber={originalNumber}
                    selectedOptionId={answers.multipleChoice[question.id]}
                    selectedOptionIds={answers.multipleSelect?.[question.id] ?? []}
                    isChecked={Boolean(answers.checkedQuestions[question.id])}
                    isReviewMode
                  />
                );
              }

              if (question.type === 'true_false') {
                return (
                  <TrueFalseQuestionCard
                    key={question.id}
                    question={question}
                    questionNumber={originalNumber}
                    selectedStatements={answers.trueFalse[question.id] ?? {}}
                    isReviewMode
                  />
                );
              }

              return (
                <EssayQuestionCard
                  key={question.id}
                  question={question}
                  questionNumber={originalNumber}
                  answerText={answers.essayText[question.id] ?? ''}
                  selfRating={answers.essaySelfRating[question.id] ?? null}
                  isRevealed
                  isReviewMode
                />
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
