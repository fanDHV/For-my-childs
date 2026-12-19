import { useState } from 'react';
import { GradeHubView } from './components/GradeHubView';
import { HomeView } from './components/HomeView';
import { ProgressView } from './components/ProgressView';
import { SubjectTermsView } from './components/SubjectTermsView';
import { NavTarget, TopNav } from './components/TopNav';
import { QuizResultView } from './components/quiz/QuizResultView';
import { QuizRunnerView } from './components/quiz/QuizRunnerView';
import { isUnitAvailableToStudent } from './data/catalog';
import {
  GradeId,
  QuizAnswersState,
  QuizAttemptRecord,
  QuizUnit,
  SubjectId,
} from './types/quiz';
import { createEmptyAnswersState, gradeQuizUnit } from './utils/grading';
import {
  clearAttemptHistory,
  loadAttemptHistory,
  saveAttemptRecord,
} from './utils/storage';

type RouteState =
  | { view: 'home' }
  | { view: 'grade'; gradeId: GradeId }
  | { view: 'subject'; gradeId: GradeId; subjectId: SubjectId }
  | { view: 'quiz'; unit: QuizUnit }
  | { view: 'result'; unit: QuizUnit }
  | { view: 'progress' };

export default function App() {
  const [route, setRoute] = useState<RouteState>({ view: 'home' });
  const [answers, setAnswers] = useState<QuizAnswersState>(() =>
    createEmptyAnswersState()
  );
  const [attempts, setAttempts] = useState<QuizAttemptRecord[]>(() =>
    loadAttemptHistory()
  );
  const [quizSessionKey, setQuizSessionKey] = useState(0);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (target: NavTarget) => {
    if (target.view === 'home') {
      setRoute({ view: 'home' });
    } else if (target.view === 'grade') {
      setRoute({ view: 'grade', gradeId: target.gradeId });
    } else if (target.view === 'progress') {
      setRoute({ view: 'progress' });
    }
    scrollToTop();
  };

  const handleQuickStart = () => {
    if (route.view !== 'home') {
      setRoute({ view: 'home' });
      setTimeout(() => {
        document
          .getElementById('chon-lop')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document
        .getElementById('chon-lop')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectGrade = (gradeId: GradeId) => {
    setRoute({ view: 'grade', gradeId });
    scrollToTop();
  };

  const handleSelectSubject = (gradeId: GradeId, subjectId: SubjectId) => {
    setRoute({ view: 'subject', gradeId, subjectId });
    scrollToTop();
  };

  const handleStartQuiz = (unit: QuizUnit) => {
    if (!isUnitAvailableToStudent(unit)) return;
    setAnswers(createEmptyAnswersState());
    setQuizSessionKey((k) => k + 1);
    setRoute({ view: 'quiz', unit });
    scrollToTop();
  };

  const handleFinishQuiz = (unit: QuizUnit) => {
    const summary = gradeQuizUnit(unit, answers);
    const updatedAttempts = saveAttemptRecord({
      unitId: unit.id,
      gradeId: unit.gradeId,
      subjectId: unit.subjectId,
      termId: unit.termId,
      unitTitle: unit.title,
      mode: 'practice',
      correctObjectiveItems: summary.correctObjectiveItems,
      totalObjectiveItems: summary.totalObjectiveItems,
      essayAnsweredCount: summary.essayAnsweredCount,
      essayTotalCount: summary.essayTotalCount,
      percentage: summary.percentage,
      completedAt: new Date().toISOString(),
    });
    setAttempts(updatedAttempts);
    setRoute({ view: 'result', unit });
    scrollToTop();
  };

  const handleRestartCurrentQuiz = (unit: QuizUnit) => {
    if (!isUnitAvailableToStudent(unit)) return;
    setAnswers(createEmptyAnswersState());
    setQuizSessionKey((k) => k + 1);
    setRoute({ view: 'quiz', unit });
    scrollToTop();
  };

  const activeGradeId: GradeId | undefined =
    route.view === 'grade' || route.view === 'subject'
      ? route.gradeId
      : route.view === 'quiz' || route.view === 'result'
      ? route.unit.gradeId
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        activeView={route.view}
        activeGradeId={activeGradeId}
        onNavigate={handleNavigate}
        onQuickStart={handleQuickStart}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {route.view === 'home' ? (
          <HomeView attempts={attempts} onSelectGrade={handleSelectGrade} />
        ) : null}

        {route.view === 'grade' ? (
          <GradeHubView
            gradeId={route.gradeId}
            attempts={attempts}
            onBackHome={() => handleNavigate({ view: 'home' })}
            onSwitchGrade={handleSelectGrade}
            onSelectSubject={(subjectId) =>
              handleSelectSubject(route.gradeId, subjectId)
            }
          />
        ) : null}

        {route.view === 'subject' ? (
          <SubjectTermsView
            gradeId={route.gradeId}
            subjectId={route.subjectId}
            attempts={attempts}
            onBackHome={() => handleNavigate({ view: 'home' })}
            onBackGrade={() => handleSelectGrade(route.gradeId)}
            onStartQuiz={handleStartQuiz}
          />
        ) : null}

        {route.view === 'quiz' ? (
          <QuizRunnerView
            key={`${route.unit.id}-${quizSessionKey}`}
            unit={route.unit}
            answers={answers}
            onUpdateAnswers={setAnswers}
            onFinishQuiz={() => handleFinishQuiz(route.unit)}
            onRestartQuiz={() => handleRestartCurrentQuiz(route.unit)}
            onExitQuiz={() =>
              handleSelectSubject(route.unit.gradeId, route.unit.subjectId)
            }
          />
        ) : null}

        {route.view === 'result' ? (
          <QuizResultView
            unit={route.unit}
            answers={answers}
            summary={gradeQuizUnit(route.unit, answers)}
            onRestartQuiz={() => handleRestartCurrentQuiz(route.unit)}
            onBackSubject={() =>
              handleSelectSubject(route.unit.gradeId, route.unit.subjectId)
            }
          />
        ) : null}

        {route.view === 'progress' ? (
          <ProgressView
            attempts={attempts}
            onBackHome={() => handleNavigate({ view: 'home' })}
            onStartQuiz={handleStartQuiz}
            onClearHistory={() => setAttempts(clearAttemptHistory())}
          />
        ) : null}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
          <div>
            <span className="font-semibold text-slate-700">Vườn Tri Thức</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Cổng ôn tập nhiều môn cho học sinh Lớp 7 và Lớp 9</span>
          </div>
          <div>
            Dữ liệu câu hỏi tổ chức theo JSON · Dễ dàng mở rộng từ tài liệu
            Word/PDF
          </div>
        </div>
      </footer>
    </div>
  );
}
