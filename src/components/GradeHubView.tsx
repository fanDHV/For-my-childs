import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { GRADES, getGradeById } from '../data/catalog';
import {
  getSubjectsForGrade,
  getUnitsByGradeAndSubject,
} from '../data/quizRegistry';
import { GradeId, QuizAttemptRecord, SubjectId } from '../types/quiz';
import { getCompletedUnitIdsForGradeAndSubject } from '../utils/storage';
import { getSubjectStyles } from '../utils/subjectTheme';
import { ResilientImage } from './ResilientImage';

interface GradeHubViewProps {
  gradeId: GradeId;
  attempts: QuizAttemptRecord[];
  onBackHome: () => void;
  onSwitchGrade: (gradeId: GradeId) => void;
  onSelectSubject: (subjectId: SubjectId) => void;
}

export function GradeHubView({
  gradeId,
  attempts,
  onBackHome,
  onSwitchGrade,
  onSelectSubject,
}: GradeHubViewProps) {
  const grade = getGradeById(gradeId) ?? GRADES[0];
  const availableSubjects = getSubjectsForGrade(gradeId);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Trang chủ</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900 font-medium">{grade.name}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Danh sách môn học — {grade.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            {grade.description}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Chuyển đổi khối lớp"
          className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start sm:self-center shrink-0"
        >
          {GRADES.map((g) => {
            const isActive = g.id === gradeId;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSwitchGrade(g.id)}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {g.name}
              </button>
            );
          })}
        </div>
      </div>

      {availableSubjects.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
          <BookOpen
            className="w-9 h-9 text-emerald-600 mx-auto"
            aria-hidden="true"
          />
          <h2 className="text-lg font-bold text-slate-900">
            Chưa có môn học nào cho {grade.name}
          </h2>
          <p className="text-sm text-slate-600">
            Các môn học có tài liệu ôn tập sẽ hiển thị tự động tại đây.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {availableSubjects.map((subject) => {
            const styles = getSubjectStyles(subject.accentColor);
            const units = getUnitsByGradeAndSubject(gradeId, subject.id);
            const completedSet = getCompletedUnitIdsForGradeAndSubject(
              attempts,
              gradeId,
              subject.id
            );

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className="group text-left bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-slate-300 hover:shadow-md transition-all flex flex-col sm:flex-row cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
              >
                <div className="sm:w-48 aspect-[4/3] sm:aspect-auto bg-slate-100 shrink-0 overflow-hidden">
                  <ResilientImage
                    src={subject.imageUrl}
                    alt={subject.imageAlt ?? subject.name}
                    fallbackTitle={subject.name}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className={`font-semibold ${styles.accentText}`}>
                        {grade.name}
                      </span>
                      <span className="font-mono tabular-nums">
                        Đã ôn {completedSet.size}/{units.length} học phần
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {subject.name}
                    </h2>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {subject.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-sm">
                    <span className="text-slate-500 tabular-nums">
                      {units.length} học phần ôn tập
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                      <span>Chọn học phần</span>
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
