import { ArrowLeft, BookOpen, Play } from 'lucide-react';
import { getGradeById } from '../data/catalog';
import {
  countQuestionsByType,
  getSubjectInfo,
  getTermInfoForUnit,
  getUnitsByGradeAndSubject,
} from '../data/quizRegistry';
import {
  GradeId,
  QuizAttemptRecord,
  QuizUnit,
  SubjectId,
} from '../types/quiz';
import { getBestScoreForUnit } from '../utils/storage';
import { getSubjectStyles } from '../utils/subjectTheme';
import { ResilientImage } from './ResilientImage';

interface SubjectTermsViewProps {
  gradeId: GradeId;
  subjectId: SubjectId;
  attempts: QuizAttemptRecord[];
  onBackHome: () => void;
  onBackGrade: () => void;
  onStartQuiz: (unit: QuizUnit) => void;
}

export function SubjectTermsView({
  gradeId,
  subjectId,
  attempts,
  onBackHome,
  onBackGrade,
  onStartQuiz,
}: SubjectTermsViewProps) {
  const grade = getGradeById(gradeId);
  const subject = getSubjectInfo(gradeId, subjectId);

  if (!grade || !subject) {
    return null;
  }

  const styles = getSubjectStyles(subject.accentColor);
  const availableUnits = getUnitsByGradeAndSubject(gradeId, subjectId);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <button
            type="button"
            onClick={onBackHome}
            className="hover:text-slate-900 transition-colors cursor-pointer"
          >
            Trang chủ
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={onBackGrade}
            className="hover:text-slate-900 transition-colors cursor-pointer"
          >
            {grade.name}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-slate-900 font-medium">{subject.name}</span>
        </div>

        <button
          type="button"
          onClick={onBackGrade}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay lại danh sách môn {grade.name}</span>
        </button>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-4 aspect-[4/3] md:aspect-auto bg-slate-100">
          <ResilientImage
            src={subject.imageUrl}
            alt={subject.imageAlt ?? subject.name}
            fallbackTitle={subject.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="text-xs font-semibold tracking-wide text-slate-500 tabular-nums">
              <span className={styles.accentText}>{grade.name}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{availableUnits.length} HỌC PHẦN ÔN TẬP HIỆN CÓ</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {subject.name}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {subject.shortDescription} Chọn một học phần bên dưới để luyện tập
              từng câu hỏi và xem giải thích chi tiết ngay sau khi trả lời.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <p className="text-xs sm:text-sm text-slate-600">
              <strong className="font-semibold text-slate-800">
                Chế độ Luyện tập:
              </strong>{' '}
              Trả lời từng câu, kiểm tra kết quả ngay lập tức và xem lời giải
              chi tiết.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-slate-900">
            Các học phần ôn tập hiện có
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Chỉ hiển thị các học kỳ đã có nội dung ôn tập
          </p>
        </div>

        {availableUnits.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
            <BookOpen
              className="w-8 h-8 text-slate-400 mx-auto"
              aria-hidden="true"
            />
            <p className="text-sm text-slate-600">
              Môn học này hiện chưa có học phần ôn tập nào.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {availableUnits.map((unit, index) => {
              const term = getTermInfoForUnit(unit);
              const counts = countQuestionsByType(unit);
              const bestRecord = getBestScoreForUnit(attempts, unit.id);

              return (
                <div
                  key={unit.id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700 tabular-nums">
                        Học phần 0{index + 1}
                      </span>
                      {bestRecord ? (
                        <span className="font-mono tabular-nums font-medium text-emerald-700">
                          Cao nhất: {bestRecord.percentage}%
                        </span>
                      ) : (
                        <span>Chưa làm bài</span>
                      )}
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                      {term.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {unit.description}
                    </p>

                    <div className="text-xs sm:text-sm text-slate-500 tabular-nums pt-1">
                      {counts.multipleChoice > 0 ? (
                        <span>{counts.multipleChoice} Trắc nghiệm</span>
                      ) : null}
                      {counts.trueFalse > 0 ? (
                        <>
                          {counts.multipleChoice > 0 ? (
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                          ) : null}
                          <span>
                            {counts.trueFalse} Đúng/Sai ({counts.trueFalseStatements} ý)
                          </span>
                        </>
                      ) : null}
                      {counts.essay > 0 ? (
                        <>
                          {counts.multipleChoice > 0 || counts.trueFalse > 0 ? (
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                          ) : null}
                          <span>{counts.essay} Tự luận</span>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-4">
                    <span className="text-xs text-slate-500">
                      {unit.isSamplePack
                        ? 'Bộ câu hỏi mẫu thử nghiệm'
                        : 'Đề ôn tập'}
                    </span>

                    <button
                      type="button"
                      onClick={() => onStartQuiz(unit)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
                    >
                      <Play className="w-4 h-4" aria-hidden="true" />
                      <span>Bắt đầu làm bài</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
