import {
  GradeId,
  QuizQuestion,
  QuizUnit,
  SubjectId,
  SubjectInfo,
  SubjectQuestionFile,
  TermId,
  TermInfo,
} from '../types/quiz';
import {
  GRADES,
  SUBJECT_PRESETS,
  getTermPreset,
  isUnitAvailableToStudent,
} from './catalog';

/**
 * Tự động nạp toàn bộ các tệp JSON môn học và đề ôn tập trong thư mục questions/.
 * Để thêm môn học mới (ví dụ: gdcd.json, ngu-van.json...) hoặc xóa môn/học kỳ,
 * chỉ cần thêm/chỉnh sửa tệp JSON tương ứng mà không cần sửa mã nguồn giao diện.
 */
const QUESTION_FILE_MODULES = import.meta.glob<SubjectQuestionFile>(
  './questions/**/*.json',
  {
    eager: true,
    import: 'default',
  }
);

const RAW_SUBJECT_FILES: SubjectQuestionFile[] = Object.values(
  QUESTION_FILE_MODULES
).filter(
  (file): file is SubjectQuestionFile =>
    Boolean(file && file.gradeId && file.subjectId && Array.isArray(file.units))
);

function resolveSubjectInfo(file: SubjectQuestionFile): SubjectInfo {
  const preset = SUBJECT_PRESETS[file.subjectId];
  return {
    id: file.subjectId,
    gradeId: file.gradeId,
    name: file.subjectName ?? preset?.name ?? file.subjectId,
    shortDescription:
      file.shortDescription ??
      preset?.shortDescription ??
      'Hệ thống câu hỏi ôn tập theo từng học kỳ.',
    accentColor: file.accentColor ?? preset?.accentColor ?? 'emerald',
    imageUrl: file.imageUrl ?? preset?.imageUrl,
    imageAlt:
      file.imageAlt ??
      preset?.imageAlt ??
      `Minh họa môn ${file.subjectName ?? preset?.name ?? file.subjectId}`,
    order: file.subjectOrder ?? preset?.order ?? 99,
  };
}

function isQuestionConfirmedForPractice(question: QuizQuestion): boolean {
  if (question.requiresTeacherConfirmation) {
    return false;
  }
  if (
    question.type === 'multiple_choice' &&
    question.correctOptionId === null &&
    (!Array.isArray(question.correctOptionIds) ||
      question.correctOptionIds.length === 0)
  ) {
    return false;
  }
  return true;
}

/**
 * Chỉ giữ lại các học phần thuộc học kỳ đang mở (ENABLED),
 * không phải gói mẫu minh họa (isSamplePack) và có câu hỏi đã xác nhận thực tế.
 * Các câu hỏi chưa được giáo viên xác nhận vẫn được giữ nguyên trong JSON
 * nhưng không đưa vào bài luyện tập chính thức.
 */
function getNonEmptyUnitsFromFile(file: SubjectQuestionFile): QuizUnit[] {
  return file.units
    .filter((unit) => isUnitAvailableToStudent(unit))
    .map((unit) => ({
      ...unit,
      gradeId: unit.gradeId ?? file.gradeId,
      subjectId: unit.subjectId ?? file.subjectId,
      questions: unit.questions.filter(isQuestionConfirmedForPractice),
    }))
    .filter((unit) => unit.questions.length > 0)
    .sort((a, b) => {
      const termA = getTermPreset(a.termId, a.termName, a.order);
      const termB = getTermPreset(b.termId, b.termName, b.order);
      return termA.order - termB.order;
    });
}

const ALL_AVAILABLE_UNITS: QuizUnit[] = RAW_SUBJECT_FILES.flatMap(
  getNonEmptyUnitsFromFile
);

/**
 * Trả về danh sách các môn học có ít nhất 1 học phần ôn tập cho khối lớp được chọn.
 */
export function getSubjectsForGrade(gradeId: GradeId): SubjectInfo[] {
  const subjectMap = new Map<SubjectId, SubjectInfo>();

  for (const file of RAW_SUBJECT_FILES) {
    if (file.gradeId !== gradeId) continue;
    const validUnits = getNonEmptyUnitsFromFile(file);
    if (validUnits.length === 0) continue;

    if (!subjectMap.has(file.subjectId)) {
      subjectMap.set(file.subjectId, resolveSubjectInfo(file));
    }
  }

  return Array.from(subjectMap.values()).sort(
    (a, b) => (a.order ?? 99) - (b.order ?? 99)
  );
}

export interface AvailableSubjectOverview {
  subject: SubjectInfo;
  gradeNames: string[];
  totalUnits: number;
}

/**
 * Tổng hợp các môn học hiện có trên toàn cổng để hiển thị trên trang chủ.
 */
export function getAvailableSubjectsOverview(): AvailableSubjectOverview[] {
  const map = new Map<
    SubjectId,
    { subject: SubjectInfo; gradeIds: Set<GradeId>; totalUnits: number }
  >();

  for (const file of RAW_SUBJECT_FILES) {
    const validUnits = getNonEmptyUnitsFromFile(file);
    if (validUnits.length === 0) continue;

    const existing = map.get(file.subjectId);
    if (existing) {
      existing.gradeIds.add(file.gradeId);
      existing.totalUnits += validUnits.length;
    } else {
      map.set(file.subjectId, {
        subject: resolveSubjectInfo(file),
        gradeIds: new Set([file.gradeId]),
        totalUnits: validUnits.length,
      });
    }
  }

  return Array.from(map.values())
    .sort((a, b) => (a.subject.order ?? 99) - (b.subject.order ?? 99))
    .map((entry) => ({
      subject: entry.subject,
      gradeNames: GRADES.filter((g) => entry.gradeIds.has(g.id)).map(
        (g) => g.name
      ),
      totalUnits: entry.totalUnits,
    }));
}

export function getSubjectInfo(
  gradeId: GradeId,
  subjectId: SubjectId
): SubjectInfo | undefined {
  const match = RAW_SUBJECT_FILES.find(
    (file) => file.gradeId === gradeId && file.subjectId === subjectId
  );
  if (match) {
    return resolveSubjectInfo(match);
  }
  const preset = SUBJECT_PRESETS[subjectId];
  if (preset) {
    return { id: subjectId, gradeId, ...preset };
  }
  return undefined;
}

export function getSubjectDisplayName(subjectId: SubjectId): string {
  const fromFile = RAW_SUBJECT_FILES.find(
    (file) => file.subjectId === subjectId && file.subjectName
  );
  if (fromFile?.subjectName) return fromFile.subjectName;
  return SUBJECT_PRESETS[subjectId]?.name ?? subjectId;
}

/**
 * Trả về các học phần ôn tập hiện có nội dung cho khối lớp và môn học cụ thể.
 */
export function getUnitsByGradeAndSubject(
  gradeId: GradeId,
  subjectId: SubjectId
): QuizUnit[] {
  const matchingFiles = RAW_SUBJECT_FILES.filter(
    (file) => file.gradeId === gradeId && file.subjectId === subjectId
  );

  const units = matchingFiles.flatMap(getNonEmptyUnitsFromFile);

  return units.sort((a, b) => {
    const termA = getTermPreset(a.termId, a.termName, a.order);
    const termB = getTermPreset(b.termId, b.termName, b.order);
    return termA.order - termB.order;
  });
}

export function getTotalAvailableUnitsForGrade(gradeId: GradeId): number {
  return ALL_AVAILABLE_UNITS.filter((unit) => unit.gradeId === gradeId).length;
}

export function getTermInfoForUnit(unit: QuizUnit): TermInfo {
  return getTermPreset(unit.termId, unit.termName, unit.order);
}

export function getTermDisplayName(
  termId: TermId,
  unitId?: string
): string {
  if (unitId) {
    const unit = getUnitById(unitId);
    if (unit) {
      return getTermPreset(unit.termId, unit.termName, unit.order).name;
    }
  }
  return getTermPreset(termId).name;
}

export function getUnitById(unitId: string): QuizUnit | undefined {
  return ALL_AVAILABLE_UNITS.find((unit) => unit.id === unitId);
}

export function countQuestionsByType(unit: QuizUnit) {
  let multipleChoice = 0;
  let trueFalse = 0;
  let trueFalseStatements = 0;
  let essay = 0;

  for (const q of unit.questions) {
    if (q.type === 'multiple_choice') {
      multipleChoice += 1;
    } else if (q.type === 'true_false') {
      trueFalse += 1;
      trueFalseStatements += q.statements.length;
    } else if (q.type === 'essay') {
      essay += 1;
    }
  }

  return {
    total: unit.questions.length,
    multipleChoice,
    trueFalse,
    trueFalseStatements,
    essay,
  };
}
