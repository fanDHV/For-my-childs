import {
  MultipleChoiceQuestion,
  QuizAnswersState,
  QuizGradingSummary,
  QuizQuestion,
  QuizUnit,
} from '../types/quiz';

export function isMultiSelectQuestion(question: MultipleChoiceQuestion): boolean {
  return (
    Array.isArray(question.correctOptionIds) &&
    question.correctOptionIds.length > 0
  );
}

export function isMultiSelectCorrect(
  selectedIds: string[] | undefined,
  correctIds: string[] | undefined
): boolean {
  if (
    !correctIds ||
    correctIds.length === 0 ||
    !selectedIds ||
    selectedIds.length === 0
  ) {
    return false;
  }
  const selectedSet = new Set(selectedIds);
  const correctSet = new Set(correctIds);
  if (selectedSet.size !== correctSet.size) return false;
  for (const id of correctSet) {
    if (!selectedSet.has(id)) return false;
  }
  return true;
}

export function createEmptyAnswersState(): QuizAnswersState {
  return {
    multipleChoice: {},
    multipleSelect: {},
    trueFalse: {},
    essayText: {},
    essaySelfRating: {},
    checkedQuestions: {},
  };
}

export function isQuestionAnswered(
  question: QuizQuestion,
  answers: QuizAnswersState
): boolean {
  if (question.type === 'multiple_choice') {
    if (isMultiSelectQuestion(question)) {
      return Boolean(answers.checkedQuestions[question.id]);
    }
    return Boolean(answers.multipleChoice[question.id]);
  }
  if (question.type === 'true_false') {
    const tfMap = answers.trueFalse[question.id] ?? {};
    return question.statements.every((st) => typeof tfMap[st.id] === 'boolean');
  }
  if (question.type === 'essay') {
    const text = (answers.essayText[question.id] ?? '').trim();
    return text.length > 0 || Boolean(answers.essaySelfRating[question.id]);
  }
  return false;
}

export function gradeQuizUnit(
  unit: QuizUnit,
  answers: QuizAnswersState
): QuizGradingSummary {
  let mcCorrectCount = 0;
  let mcTotalCount = 0;
  let tfCorrectStatements = 0;
  let tfTotalStatements = 0;
  let essayAnsweredCount = 0;
  let essayTotalCount = 0;
  let unansweredObjectiveItems = 0;
  let pendingReviewCount = 0;

  for (const question of unit.questions) {
    if (question.type === 'multiple_choice') {
      if (isMultiSelectQuestion(question)) {
        if (question.requiresTeacherConfirmation) {
          pendingReviewCount += 1;
          continue;
        }

        mcTotalCount += 1;
        const selected = answers.multipleSelect?.[question.id] ?? [];
        const checked = Boolean(answers.checkedQuestions[question.id]);
        if (!checked && selected.length === 0) {
          unansweredObjectiveItems += 1;
        } else if (isMultiSelectCorrect(selected, question.correctOptionIds)) {
          mcCorrectCount += 1;
        }
        continue;
      }

      if (
        question.requiresTeacherConfirmation ||
        question.correctOptionId === null
      ) {
        pendingReviewCount += 1;
        continue;
      }

      mcTotalCount += 1;
      const chosen = answers.multipleChoice[question.id];
      if (!chosen) {
        unansweredObjectiveItems += 1;
      } else if (chosen === question.correctOptionId) {
        mcCorrectCount += 1;
      }
    } else if (question.type === 'true_false') {
      if (question.requiresTeacherConfirmation) {
        pendingReviewCount += 1;
        continue;
      }

      const tfMap = answers.trueFalse[question.id] ?? {};
      for (const st of question.statements) {
        tfTotalStatements += 1;
        if (typeof tfMap[st.id] !== 'boolean') {
          unansweredObjectiveItems += 1;
        } else if (tfMap[st.id] === st.isTrue) {
          tfCorrectStatements += 1;
        }
      }
    } else if (question.type === 'essay') {
      essayTotalCount += 1;
      const text = (answers.essayText[question.id] ?? '').trim();
      if (text.length > 0 || answers.essaySelfRating[question.id]) {
        essayAnsweredCount += 1;
      }
    }
  }

  const totalObjectiveItems = mcTotalCount + tfTotalStatements;
  const correctObjectiveItems = mcCorrectCount + tfCorrectStatements;
  const incorrectObjectiveItems =
    totalObjectiveItems - correctObjectiveItems - unansweredObjectiveItems;

  const percentage =
    totalObjectiveItems > 0
      ? Math.round((correctObjectiveItems / totalObjectiveItems) * 100)
      : 0;

  return {
    correctObjectiveItems,
    totalObjectiveItems,
    incorrectObjectiveItems: Math.max(0, incorrectObjectiveItems),
    unansweredObjectiveItems,
    pendingReviewCount,
    mcCorrectCount,
    mcTotalCount,
    tfCorrectStatements,
    tfTotalStatements,
    essayAnsweredCount,
    essayTotalCount,
    percentage,
  };
}
