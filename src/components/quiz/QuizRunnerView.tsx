import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { getGradeById } from '../../data/catalog';
import { getSubjectInfo, getTermInfoForUnit } from '../../data/quizRegistry';
import {
  EssaySelfRating,
  QuizAnswersState,
  QuizUnit,
} from '../../types/quiz';
import { isQuestionAnswered } from '../../utils/grading';
import { EssayQuestionCard } from './EssayQuestionCard';
import { MultipleChoiceQuestionCard } from './MultipleChoiceQuestionCard';
import { TrueFalseQuestionCard } from './TrueFalseQuestionCard';

interface QuizRunnerViewProps {
  unit: QuizUnit;
  answers: QuizAnswersState;
  onUpdateAnswers: (updater: (prev: QuizAnswersState) => QuizAnswersState) => void;
  onFinishQuiz: () => void;
  onRestartQuiz: () => void;
  onExitQuiz: () => void;
}

export function QuizRunnerView({
  unit,
  answers,
  onUpdateAnswers,
  onFinishQuiz,
  onRestartQuiz,
  onExitQuiz,
}: QuizRunnerViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const grade = getGradeById(unit.gradeId);
  const subject = getSubjectInfo(unit.gradeId, unit.subjectId);
  const term = getTermInfoForUnit(unit);

  const totalQuestions = unit.questions.length;
  const currentQuestion = unit.questions[currentIndex];

  const answeredCount = unit.questions.filter((q) =>
    isQuestionAnswered(q, answers)
  ).length;
  const progressPercent =
    totalQuestions > 0
      ? Math.round(((currentIndex + 1) / totalQuestions) * 100)
      : 0;

  if (!currentQuestion) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
        <p className="text-slate-600">Học phần này chưa có câu hỏi.</p>
        <button
          type="button"
          onClick={onExitQuiz}
          className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold cursor-pointer"
        >
          Quay lại môn học
        </button>
      </div>
    );
  }

  const handleSelectMc = (questionId: string, optionId: string) => {
    onUpdateAnswers((prev) => ({
      ...prev,
      multipleChoice: { ...prev.multipleChoice, [questionId]: optionId },
      checkedQuestions: { ...prev.checkedQuestions, [questionId]: true },
    }));
  };

  const handleToggleMultiMc = (questionId: string, optionId: string) => {
    onUpdateAnswers((prev) => {
      if (prev.checkedQuestions[questionId]) return prev;
      const current = prev.multipleSelect?.[questionId] ?? [];
      const next = current.includes(optionId)
        ? current.filter((id) => id !== optionId)
        : [...current, optionId];
      return {
        ...prev,
        multipleSelect: { ...(prev.multipleSelect ?? {}), [questionId]: next },
      };
    });
  };

  const handleCheckMultiMc = (questionId: string) => {
    onUpdateAnswers((prev) => ({
      ...prev,
      checkedQuestions: { ...prev.checkedQuestions, [questionId]: true },
    }));
  };

  const handleSelectTf = (
    questionId: string,
    statementId: string,
    value: boolean
  ) => {
    onUpdateAnswers((prev) => ({
      ...prev,
      trueFalse: {
        ...prev.trueFalse,
        [questionId]: {
          ...(prev.trueFalse[questionId] ?? {}),
          [statementId]: value,
        },
      },
    }));
  };

  const handleEssayText = (questionId: string, text: string) => {
    onUpdateAnswers((prev) => ({
      ...prev,
      essayText: { ...prev.essayText, [questionId]: text },
    }));
  };

  const handleEssaySelfRating = (
    questionId: string,
    rating: EssaySelfRating
  ) => {
    onUpdateAnswers((prev) => ({
      ...prev,
      essaySelfRating: { ...prev.essaySelfRating, [questionId]: rating },
    }));
  };

  const handleRevealEssay = (questionId: string) => {
    onUpdateAnswers((prev) => ({
      ...prev,
      checkedQuestions: { ...prev.checkedQuestions, [questionId]: true },
    }));
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    onRestartQuiz();
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExitQuiz}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay lại học phần</span>
        </button>

        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Làm lại từ đầu</span>
        </button>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-1">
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
              <span className="font-semibold text-emerald-700">
                Chế độ Luyện tập
              </span>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900">
              {unit.title}
            </h1>
          </div>

          <div className="text-sm font-mono tabular-nums text-slate-700 shrink-0">
            Câu {currentIndex + 1}/{totalQuestions} · Đã làm {answeredCount}/
            {totalQuestions}
          </div>
        </div>

        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-600 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-2 pt-1"
          aria-label="Điều hướng nhanh các câu hỏi"
        >
          {unit.questions.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const answered = isQuestionAnswered(q, answers);
            const checked = Boolean(answers.checkedQuestions[q.id]);

            let btnStyle =
              'bg-white border-slate-200 text-slate-600 hover:bg-slate-50';
            if (isCurrent) {
              btnStyle = 'bg-slate-900 border-slate-900 text-white';
            } else if (answered || checked) {
              btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Chuyển đến câu ${idx + 1}`}
                aria-current={isCurrent ? 'step' : undefined}
                className={`w-9 h-9 rounded-lg border text-xs font-mono font-semibold tabular-nums flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${btnStyle}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </section>

      {currentQuestion.type === 'multiple_choice' ? (
        <MultipleChoiceQuestionCard
          key={currentQuestion.id}
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          selectedOptionId={answers.multipleChoice[currentQuestion.id]}
          selectedOptionIds={answers.multipleSelect?.[currentQuestion.id] ?? []}
          isChecked={Boolean(answers.checkedQuestions[currentQuestion.id])}
          onSelectOption={(optId) =>
            handleSelectMc(currentQuestion.id, optId)
          }
          onToggleOption={(optId) =>
            handleToggleMultiMc(currentQuestion.id, optId)
          }
          onCheckAnswer={() => handleCheckMultiMc(currentQuestion.id)}
        />
      ) : null}

      {currentQuestion.type === 'true_false' ? (
        <TrueFalseQuestionCard
          key={currentQuestion.id}
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          selectedStatements={answers.trueFalse[currentQuestion.id] ?? {}}
          onSelectStatement={(stId, val) =>
            handleSelectTf(currentQuestion.id, stId, val)
          }
        />
      ) : null}

      {currentQuestion.type === 'essay' ? (
        <EssayQuestionCard
          key={currentQuestion.id}
          question={currentQuestion}
          questionNumber={currentIndex + 1}
          answerText={answers.essayText[currentQuestion.id] ?? ''}
          selfRating={answers.essaySelfRating[currentQuestion.id] ?? null}
          isRevealed={Boolean(answers.checkedQuestions[currentQuestion.id])}
          onChangeText={(txt) => handleEssayText(currentQuestion.id, txt)}
          onChangeSelfRating={(rating) =>
            handleEssaySelfRating(currentQuestion.id, rating)
          }
          onRevealAnswer={() => handleRevealEssay(currentQuestion.id)}
        />
      ) : null}

      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors whitespace-nowrap ${
            currentIndex === 0
              ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer'
          }`}
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Câu trước</span>
        </button>

        <div className="flex items-center gap-3">
          {currentIndex < totalQuestions - 1 ? (
            <button
              type="button"
              onClick={() =>
                setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <span>Câu tiếp theo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onFinishQuiz}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Xem kết quả tổng kết</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
