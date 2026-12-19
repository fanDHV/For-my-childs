import { getUnitById } from '../data/quizRegistry';
import { GradeId, QuizAttemptRecord, SubjectId } from '../types/quiz';

const STORAGE_KEY = 'vuon_tri_thuc_attempts_v1';

export function loadAttemptHistory(): QuizAttemptRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveAttemptRecord(record: QuizAttemptRecord): QuizAttemptRecord[] {
  const existing = loadAttemptHistory();
  const updated = [record, ...existing].slice(0, 100);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota issues gracefully
  }
  return updated;
}

export function clearAttemptHistory(): QuizAttemptRecord[] {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
  return [];
}

export function getBestScoreForUnit(
  attempts: QuizAttemptRecord[],
  unitId: string
): QuizAttemptRecord | undefined {
  const unitAttempts = attempts.filter((a) => a.unitId === unitId);
  if (unitAttempts.length === 0) return undefined;
  return unitAttempts.reduce((best, curr) =>
    curr.percentage >= best.percentage ? curr : best
  );
}

export function getCompletedUnitIdsForGradeAndSubject(
  attempts: QuizAttemptRecord[],
  gradeId: GradeId,
  subjectId: SubjectId
): Set<string> {
  return new Set(
    attempts
      .filter(
        (a) =>
          a.gradeId === gradeId &&
          a.subjectId === subjectId &&
          Boolean(getUnitById(a.unitId))
      )
      .map((a) => a.unitId)
  );
}

export function getCompletedUnitCountForGrade(
  attempts: QuizAttemptRecord[],
  gradeId: GradeId
): number {
  return new Set(
    attempts
      .filter((a) => a.gradeId === gradeId && Boolean(getUnitById(a.unitId)))
      .map((a) => a.unitId)
  ).size;
}
