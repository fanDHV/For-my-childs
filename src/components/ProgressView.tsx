import { useState } from 'react';
import { ArrowLeft, BookOpen, RotateCcw, Trash2 } from 'lucide-react';
import { getGradeById } from '../data/catalog';
import {
  getSubjectDisplayName,
  getTermDisplayName,
  getUnitById,
} from '../data/quizRegistry';
import { GradeId, QuizAttemptRecord, QuizUnit } from '../types/quiz';

interface ProgressViewProps {
  attempts: QuizAttemptRecord[];
  onBackHome: () => void;
  onStartQuiz: (unit: QuizUnit) => void;
  onClearHistory: () => void;
}

export function ProgressView({
  attempts,
  onBackHome,
  onStartQuiz,
  onClearHistory,
}: ProgressViewProps) {
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeId>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  const filtered = attempts.filter((a) =>
    gradeFilter === 'all' ? true : a.gradeId === gradeFilter
  );

  const averagePercent =
    filtered.length > 0
      ? Math.round(
          filtered.reduce((sum, item) => sum + item.percentage, 0) /
            filtered.length
        )
      : 0;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Trang chủ</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Tiến độ ôn tập của em
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Lưu lại lịch sử các bài đã làm trên trình duyệt để em dễ dàng theo
            dõi và ôn lại.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Lọc lịch sử theo khối lớp"
          className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl self-start sm:self-center"
        >
          <button
            type="button"
            role="tab"
            aria-selected={gradeFilter === 'all'}
            onClick={() => setGradeFilter('all')}
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              gradeFilter === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tất cả
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={gradeFilter === 'lop-7'}
            onClick={() => setGradeFilter('lop-7')}
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              gradeFilter === 'lop-7'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lớp 7
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={gradeFilter === 'lop-9'}
            onClick={() => setGradeFilter('lop-9')}
            className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              gradeFilter === 'lop-9'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Lớp 9
          </button>
        </div>
      </div>

      {filtered.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="text-xs font-medium text-slate-500">
                Tổng lượt làm bài
              </div>
              <div className="text-3xl font-extrabold font-mono tabular-nums text-slate-900 mt-1">
                {filtered.length}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="text-xs font-medium text-slate-500">
                Điểm trung bình khách quan
              </div>
              <div className="text-3xl font-extrabold font-mono tabular-nums text-emerald-700 mt-1">
                {averagePercent}%
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-slate-500">
                  Quản lý dữ liệu lưu cục bộ
                </div>
                <div className="text-sm text-slate-700 mt-1">
                  Xóa lịch sử nếu muốn đặt lại
                </div>
              </div>
              {!confirmClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-rose-700 hover:bg-rose-50 cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Xóa lịch sử</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmClear(false);
                      onClearHistory();
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    Xác nhận xóa
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
            {filtered.map((attempt, index) => {
              const grade = getGradeById(attempt.gradeId);
              const subjectName = getSubjectDisplayName(attempt.subjectId);
              const termName = getTermDisplayName(
                attempt.termId,
                attempt.unitId
              );
              const unit = getUnitById(attempt.unitId);
              const formattedDate = new Date(
                attempt.completedAt
              ).toLocaleString('vi-VN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <div
                  key={`${attempt.unitId}-${attempt.completedAt}-${index}`}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">
                        {grade?.name}
                      </span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{subjectName}</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{termName}</span>
                    </div>
                    <div className="text-base font-bold text-slate-900">
                      {attempt.unitTitle}
                    </div>
                    <div className="text-xs text-slate-500 tabular-nums">
                      <span>Chế độ Luyện tập</span>
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{formattedDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                    <div className="text-left sm:text-right">
                      <div className="text-lg font-extrabold font-mono tabular-nums text-emerald-700">
                        {attempt.percentage}%
                      </div>
                      <div className="text-xs font-mono tabular-nums text-slate-500">
                        Đúng {attempt.correctObjectiveItems}/
                        {attempt.totalObjectiveItems} ý
                      </div>
                    </div>

                    {unit ? (
                      <button
                        type="button"
                        onClick={() => onStartQuiz(unit)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 text-xs sm:text-sm font-semibold text-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Làm lại</span>
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
          <BookOpen
            className="w-10 h-10 text-emerald-600 mx-auto"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              Chưa có lịch sử làm bài
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Hãy chọn khối Lớp 7 hoặc Lớp 9 và hoàn thành một học phần ôn tập
              đầu tiên để xem thống kê tiến độ tại đây.
            </p>
          </div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Chọn khối lớp ôn tập
          </button>
        </div>
      )}
    </div>
  );
}
