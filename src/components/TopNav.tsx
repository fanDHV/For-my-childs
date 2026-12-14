import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GradeId } from '../types/quiz';

export type NavTarget =
  | { view: 'home' }
  | { view: 'grade'; gradeId: GradeId }
  | { view: 'progress' };

interface TopNavProps {
  activeView: 'home' | 'grade' | 'subject' | 'quiz' | 'result' | 'progress';
  activeGradeId?: GradeId;
  onNavigate: (target: NavTarget) => void;
  onQuickStart: () => void;
}

export function TopNav({
  activeView,
  activeGradeId,
  onNavigate,
  onQuickStart,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (target: NavTarget) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  const isHome = activeView === 'home';
  const isGrade7 =
    (activeView === 'grade' || activeView === 'subject') &&
    activeGradeId === 'lop-7';
  const isGrade9 =
    (activeView === 'grade' || activeView === 'subject') &&
    activeGradeId === 'lop-9';
  const isProgress = activeView === 'progress';

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => handleNav({ view: 'home' })}
          className="text-lg font-bold tracking-tight text-slate-900 hover:text-emerald-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
        >
          Vườn Tri Thức
        </button>

        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleNav({ view: 'home' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-sm ${
              isHome
                ? 'border-emerald-600 text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Trang chủ
          </button>
          <button
            type="button"
            onClick={() => handleNav({ view: 'grade', gradeId: 'lop-7' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-sm ${
              isGrade7
                ? 'border-emerald-600 text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Lớp 7
          </button>
          <button
            type="button"
            onClick={() => handleNav({ view: 'grade', gradeId: 'lop-9' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-sm ${
              isGrade9
                ? 'border-emerald-600 text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Lớp 9
          </button>
          <button
            type="button"
            onClick={() => handleNav({ view: 'progress' })}
            className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-sm ${
              isProgress
                ? 'border-emerald-600 text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Tiến độ ôn tập
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onQuickStart();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
          >
            Bắt đầu ôn tập
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <button
            type="button"
            onClick={() => handleNav({ view: 'home' })}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              isHome
                ? 'bg-emerald-50 text-emerald-800'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Trang chủ
          </button>
          <button
            type="button"
            onClick={() => handleNav({ view: 'grade', gradeId: 'lop-7' })}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              isGrade7
                ? 'bg-emerald-50 text-emerald-800'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Lớp 7
          </button>
          <button
            type="button"
            onClick={() => handleNav({ view: 'grade', gradeId: 'lop-9' })}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              isGrade9
                ? 'bg-emerald-50 text-emerald-800'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Lớp 9
          </button>
          <button
            type="button"
            onClick={() => handleNav({ view: 'progress' })}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              isProgress
                ? 'bg-emerald-50 text-emerald-800'
                : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Tiến độ ôn tập
          </button>
        </div>
      ) : null}
    </header>
  );
}
