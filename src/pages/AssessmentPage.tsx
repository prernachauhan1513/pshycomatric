import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnalyzingScreen } from '../components/AnalyzingScreen';
import { Navbar } from '../components/Navbar';
import { ProfileStep } from '../components/ProfileStep';
import { QuestionStep } from '../components/QuestionStep';
import { QUESTIONS } from '../data/questions';
import { clearDraft, loadDraft, saveDraft } from '../lib/draft';
import {
  buildRecommendations,
  computeTraitScores,
  getPersona,
  getSortedTraits,
} from '../lib/scoring';
import { generateShareSlug, saveReport } from '../lib/supabase';
import { PsychometricReport, StudentProfile, TraitKey } from '../types/assessment';

const DEFAULT_PROFILE: StudentProfile = {
  studentName: '',
  classLevel: 10,
  currentStream: null,
};

export function AssessmentPage() {
  const navigate = useNavigate();

  const [initialDraft] = useState(() => loadDraft());
  const [profile, setProfile] = useState<StudentProfile>(
    initialDraft?.profile ?? DEFAULT_PROFILE
  );
  const [step, setStep] = useState<'profile' | 'questions' | 'analyzing'>('profile');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(
    initialDraft?.currentQuestionIndex ?? 0
  );
  const [answers, setAnswers] = useState<Record<number, number>>(
    initialDraft?.answers ?? {}
  );
  const [hasSavedDraft, setHasSavedDraft] = useState<boolean>(() =>
    Boolean(initialDraft && Object.keys(initialDraft.answers ?? {}).length > 0)
  );

  // Persist draft whenever profile, step, index, or answers change
  useEffect(() => {
    if (step === 'analyzing') return;
    saveDraft({
      profile,
      currentStep: step,
      currentQuestionIndex,
      answers,
      updatedAt: new Date().toISOString(),
    });
  }, [profile, step, currentQuestionIndex, answers]);

  const handleResumeDraft = () => {
    setStep('questions');
  };

  const handleResetDraft = () => {
    clearDraft();
    setProfile(DEFAULT_PROFILE);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setHasSavedDraft(false);
    setStep('profile');
  };

  const handleStartQuestions = () => {
    setStep('questions');
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];

  const handleSelectAnswer = (value: number) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };

  const handleBack = () => {
    if (currentQuestionIndex === 0) {
      setStep('profile');
      return;
    }
    setCurrentQuestionIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = async () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      return;
    }

    // Completed all 20 questions
    setStep('analyzing');

    const traitScores = computeTraitScores(answers);
    const sorted = getSortedTraits(traitScores);
    const topTraits: [TraitKey, TraitKey] = [sorted[0].key, sorted[1].key];
    const persona = getPersona(topTraits);
    const recommendations = buildRecommendations(traitScores, profile, topTraits);

    const newReport: PsychometricReport = {
      share_slug: generateShareSlug(),
      student_name: profile.studentName.trim() || null,
      class_level: profile.classLevel,
      current_stream: profile.classLevel === 12 ? profile.currentStream : null,
      answers,
      trait_scores: traitScores,
      top_traits: topTraits,
      persona_title: persona.title,
      persona_summary: persona.summary,
      recommendations,
      created_at: new Date().toISOString(),
    };

    const [, saveResult] = await Promise.all([
      new Promise((resolve) => window.setTimeout(resolve, 1650)),
      saveReport(newReport),
    ]);

    clearDraft();
    navigate(`/report/${saveResult.report.share_slug}`, {
      state: { report: saveResult.report },
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="px-4 py-8 sm:px-6 sm:py-12">
        {step === 'profile' && (
          <ProfileStep
            profile={profile}
            onChange={setProfile}
            onStart={handleStartQuestions}
            hasSavedDraft={hasSavedDraft}
            savedQuestionCount={Object.keys(answers).length}
            onResumeDraft={handleResumeDraft}
            onResetDraft={handleResetDraft}
          />
        )}

        {step === 'questions' && currentQuestion && (
          <QuestionStep
            question={currentQuestion}
            currentIndex={currentQuestionIndex}
            totalQuestions={QUESTIONS.length}
            selectedValue={answers[currentQuestion.id]}
            onSelect={handleSelectAnswer}
            onBack={handleBack}
            onNext={handleNext}
            isFirst={currentQuestionIndex === 0}
            isLast={currentQuestionIndex === QUESTIONS.length - 1}
          />
        )}

        {step === 'analyzing' && <AnalyzingScreen />}
      </main>
    </div>
  );
}
