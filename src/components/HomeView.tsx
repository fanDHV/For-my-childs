import { ArrowRight, CheckSquare, FileText, HelpCircle } from 'lucide-react';
import { GRADES, HERO_IMAGE_URL } from '../data/catalog';
import {
  getAvailableSubjectsOverview,
  getSubjectsForGrade,
  getTotalAvailableUnitsForGrade,
} from '../data/quizRegistry';
import { GradeId, QuizAttemptRecord } from '../types/quiz';
import { getCompletedUnitCountForGrade } from '../utils/storage';
import { getSubjectStyles } from '../utils/subjectTheme';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  attempts: QuizAttemptRecord[];
  onSelectGrade: (gradeId: GradeId) => void;
}

export function HomeView({ attempts, onSelectGrade }: HomeViewProps) {
  const subjectsOverview = getAvailableSubjectsOverview();

  return (
    <div className="space-y-12 sm:space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold tracking-wide text-emerald-700">
              CỔNG ÔN TẬP NHIỀU MÔN
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
              VƯỜN TRI THỨC
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Chào mừng các em học sinh Lớp 7 và Lớp 9 đến với không gian tự
              luyện tập trực tuyến. Hãy chọn khối lớp để ôn tập có hệ thống theo
              từng học phần với các dạng câu hỏi trắc nghiệm, đúng/sai và tự luận
              kèm giải thích chi tiết.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 pt-1">
            <span>Dành cho học sinh 12–15 tuổi</span>
            <span aria-hidden="true">·</span>
            <span>{subjectsOverview.length} môn học hiện có</span>
            <span aria-hidden="true">·</span>
            <span>Chế độ Luyện tập</span>
          </div>

          <div className="text-xs sm:text-sm text-slate-500 border-t border-slate-200 pt-4 max-w-xl">
            Lưu ý: Hiện tại các bộ đề đang sử dụng{' '}
            <strong className="font-semibold text-slate-700">
              câu hỏi mẫu thử nghiệm
            </strong>{' '}
            để kiểm tra đầy đủ tính năng trước khi cập nhật nội dung từ tài liệu
            ôn tập Word và PDF.
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="h-64 sm:h-80 lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <ResilientImage
              src={HERO_IMAGE_URL}
              alt="Góc học tập Vườn Tri Thức với sách mở, vở ghi chú và cây xanh"
              fallbackTitle="Vườn Tri Thức"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="chon-lop" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              Chọn khối lớp của em
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Mỗi khối lớp hiển thị các môn học và các kỳ ôn tập hiện có nội dung.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {GRADES.map((grade) => {
            const subjectsForGrade = getSubjectsForGrade(grade.id);
            const totalUnits = getTotalAvailableUnitsForGrade(grade.id);
            const completedCount = getCompletedUnitCountForGrade(
              attempts,
              grade.id
            );
            const isGrade7 = grade.id === 'lop-7';

            return (
              <div
                key={grade.id}
                className="group bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-emerald-400 hover:shadow-md transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`text-xs font-semibold tracking-wide ${
                        isGrade7 ? 'text-emerald-700' : 'text-blue-700'
                      }`}
                    >
                      KHỐI TRUNG HỌC CƠ SỞ · {grade.ageRange.toUpperCase()}
                    </span>
                    <span className="text-xs font-mono tabular-nums text-slate-500">
                      Đã ôn {completedCount}/{totalUnits} học phần
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
                    {grade.shortLabel}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {grade.description}
                  </p>

                  <div className="text-xs sm:text-sm text-slate-500 pt-1 tabular-nums">
                    {subjectsForGrade.length} môn học · {totalUnits} học phần ôn
                    tập sẵn sàng
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectGrade(grade.id)}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                      isGrade7
                        ? 'bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-600'
                        : 'bg-blue-600 hover:bg-blue-700 focus-visible:ring-blue-600'
                    }`}
                  >
                    <span>Vào ôn tập {grade.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {subjectsOverview.length > 0 ? (
        <section className="space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Các môn học hiện có
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Danh sách môn học và học phần được cập nhật linh hoạt theo từng
              khối lớp.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subjectsOverview.map(({ subject, gradeNames, totalUnits }) => {
              const styles = getSubjectStyles(subject.accentColor);
              return (
                <div
                  key={subject.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                    <ResilientImage
                      src={subject.imageUrl}
                      alt={subject.imageAlt ?? subject.name}
                      fallbackTitle={subject.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <h3 className={`text-base font-bold ${styles.accentText}`}>
                        {subject.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {subject.shortDescription}
                      </p>
                    </div>
                    <p className="text-xs text-slate-500 pt-2 border-t border-slate-100 tabular-nums">
                      {gradeNames.join(', ')} · {totalUnits} học phần
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            Ba dạng bài luyện tập tương tác
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Thiết kế bám sát cấu trúc đề kiểm tra định kỳ bậc trung học cơ sở.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
              <HelpCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              <span>Trắc nghiệm nhiều lựa chọn</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Chọn một đáp án đúng nhất trong các phương án A, B, C, D. Hệ thống
              chấm điểm ngay và giải thích lý do lựa chọn.
            </p>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
              <CheckSquare className="w-4 h-4 text-blue-600" aria-hidden="true" />
              <span>Câu hỏi Đúng / Sai</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Đánh giá độc lập từng phát biểu nhỏ (a, b, c, d) bằng nút Đúng hoặc
              Sai, kèm lời giải chi tiết cho mỗi ý.
            </p>
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FileText className="w-4 h-4 text-amber-600" aria-hidden="true" />
              <span>Câu hỏi Tự luận</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Nhập câu trả lời trực tiếp vào khung soạn thảo, sau đó đối chiếu với
              đáp án gợi ý và các ý chính cần đạt.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
