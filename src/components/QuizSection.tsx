import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Crosshair,
  HelpCircle,
  Layers,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  ORGAN_ID_QUIZ_QUESTIONS,
  QUIZ_QUESTIONS,
  THREED_CHALLENGE_TARGETS,
} from '../data/quizData';
import { ANATOMY_ORGAN_MAP, SYSTEMS_LIST, SYSTEMS_META } from '../data/completeAnatomyData';
import { QuizCategory, SexMode, SystemId } from '../data/types';
import { HumanBody3D } from './HumanBody3D';

interface QuizSectionProps {
  bestScore: number | null;
  challengeBestScore: number | null;
  onCompleteQuiz: (score: number, total: number) => void;
  onCompleteChallenge: (score: number) => void;
}

type QuizTabMode = 'knowledge' | 'organ-id' | '3d-challenge';

const QUIZ_CATEGORIES: ('All' | QuizCategory)[] = [
  'All',
  'Organ Systems',
  'Organ Functions',
  'Diseases',
  'Biomedical Devices',
  'Artificial Organs',
];

export const QuizSection: React.FC<QuizSectionProps> = ({
  bestScore,
  challengeBestScore,
  onCompleteQuiz,
  onCompleteChallenge,
}) => {
  const [tabMode, setTabMode] = useState<QuizTabMode>('knowledge');

  /* ---------------- TAB 1: Knowledge Quiz (22 Qs) ---------------- */
  const [selectedCategory, setSelectedCategory] = useState<'All' | QuizCategory>('All');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const questions = useMemo(() => {
    return selectedCategory === 'All'
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.category === selectedCategory);
  }, [selectedCategory]);

  const currentQuestion = questions[currentIdx] || questions[0];
  const selectedOption = answers[currentQuestion.id];
  const hasAnsweredCurrent = selectedOption !== undefined;

  const correctCount = questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const handleCategoryChange = (cat: 'All' | QuizCategory) => {
    setSelectedCategory(cat);
    setCurrentIdx(0);
    setAnswers({});
    setSubmitted(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (hasAnsweredCurrent || submitted) return;
    setAnswers({ ...answers, [currentQuestion.id]: optionIdx });
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx((i) => i + 1);
    } else {
      const finalCorrect = questions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0
      );
      setSubmitted(true);
      onCompleteQuiz(Math.round((finalCorrect / questions.length) * 100), questions.length);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setAnswers({});
    setSubmitted(false);
  };

  const percentage = Math.round((correctCount / questions.length) * 100);

  /* ---------------- TAB 2: Organ Identification Quiz ---------------- */
  const [orgIdx, setOrgIdx] = useState(0);
  const [orgAnswers, setOrgAnswers] = useState<Record<number, number>>({});
  const [orgSubmitted, setOrgSubmitted] = useState(false);

  const currentOrgQ = ORGAN_ID_QUIZ_QUESTIONS[orgIdx] || ORGAN_ID_QUIZ_QUESTIONS[0];
  const selectedOrgOpt = orgAnswers[currentOrgQ.id];
  const hasAnsweredOrg = selectedOrgOpt !== undefined;
  const orgCorrectCount = ORGAN_ID_QUIZ_QUESTIONS.reduce(
    (acc, q) => acc + (orgAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSelectOrgOpt = (idx: number) => {
    if (hasAnsweredOrg || orgSubmitted) return;
    setOrgAnswers({ ...orgAnswers, [currentOrgQ.id]: idx });
  };

  const handleOrgNext = () => {
    if (orgIdx < ORGAN_ID_QUIZ_QUESTIONS.length - 1) {
      setOrgIdx((i) => i + 1);
    } else {
      setOrgSubmitted(true);
    }
  };

  const handleOrgRestart = () => {
    setOrgIdx(0);
    setOrgAnswers({});
    setOrgSubmitted(false);
  };

  /* ---------------- TAB 3: 3D Organ Identification Challenge ---------------- */
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [challengeClickedMap, setChallengeClickedMap] = useState<Record<string, string>>({});
  const [challengeSystemFilter, setChallengeSystemFilter] = useState<SystemId>('all');
  const [challengeSexMode, setChallengeSexMode] = useState<SexMode>('female');
  const [showHint, setShowHint] = useState(false);
  const [challengeFinished, setChallengeFinished] = useState(false);

  const currentTarget =
    THREED_CHALLENGE_TARGETS[challengeIdx] || THREED_CHALLENGE_TARGETS[0];
  const clickedForTarget = challengeClickedMap[currentTarget.id];
  const hasAttemptedTarget = clickedForTarget !== undefined;
  const isTargetCorrect = clickedForTarget === currentTarget.organId;

  const challengeScore = THREED_CHALLENGE_TARGETS.reduce(
    (acc, t) => acc + (challengeClickedMap[t.id] === t.organId ? 1 : 0),
    0
  );
  const challengePct = Math.round((challengeScore / THREED_CHALLENGE_TARGETS.length) * 100);

  const handleChallengeOrganClick = (organId: string) => {
    if (hasAttemptedTarget || challengeFinished) return;
    setChallengeClickedMap((prev) => ({ ...prev, [currentTarget.id]: organId }));
  };

  const handleChallengeNext = () => {
    setShowHint(false);
    if (challengeIdx < THREED_CHALLENGE_TARGETS.length - 1) {
      setChallengeIdx((i) => i + 1);
      setChallengeSystemFilter('all');
    } else {
      const finalPct = Math.round(
        (THREED_CHALLENGE_TARGETS.reduce(
          (acc, t) => acc + (challengeClickedMap[t.id] === t.organId ? 1 : 0),
          0
        ) /
          THREED_CHALLENGE_TARGETS.length) *
          100
      );
      setChallengeFinished(true);
      onCompleteChallenge(finalPct);
    }
  };

  const handleChallengeRestart = () => {
    setChallengeIdx(0);
    setChallengeClickedMap({});
    setChallengeSystemFilter('all');
    setShowHint(false);
    setChallengeFinished(false);
  };

  const clickedOrganData = clickedForTarget ? ANATOMY_ORGAN_MAP[clickedForTarget] : null;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
        <div>
          <p className="text-xs font-mono-data text-cyan-400 tracking-wider uppercase">
            Engineering Biology · Module 3 Assessment Lab
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
            Quizzes & 3D Organ Challenge
          </h2>
          <p className="text-sm text-slate-300 mt-2">
            Test your understanding with the 22-question Engineering Biology quiz, identify organs across all 10 systems, or locate organs directly on the 3D body.
          </p>
        </div>

        <div className="bg-[#0B1325] border border-slate-800 rounded-xl px-4 py-3 flex items-center gap-4 shrink-0">
          <div>
            <div className="text-[11px] text-slate-400">Best Quiz</div>
            <div className="text-lg font-bold font-mono-data text-cyan-400">
              {bestScore !== null ? `${bestScore}%` : '--'}
            </div>
          </div>
          <div className="h-8 w-px bg-slate-800" />
          <div>
            <div className="text-[11px] text-slate-400">Best 3D Challenge</div>
            <div className="text-lg font-bold font-mono-data text-teal-400">
              {challengeBestScore !== null ? `${challengeBestScore}%` : '--'}
            </div>
          </div>
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0B1325] border border-slate-800 rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setTabMode('knowledge')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
            tabMode === 'knowledge'
              ? 'bg-cyan-500 text-slate-950'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Knowledge Quiz ({QUIZ_QUESTIONS.length} Qs)</span>
        </button>

        <button
          type="button"
          onClick={() => setTabMode('organ-id')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
            tabMode === 'organ-id'
              ? 'bg-cyan-500 text-slate-950'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Organ Identification ({ORGAN_ID_QUIZ_QUESTIONS.length} Qs)</span>
        </button>

        <button
          type="button"
          onClick={() => setTabMode('3d-challenge')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 ${
            tabMode === '3d-challenge'
              ? 'bg-teal-400 text-slate-950'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Crosshair className="w-3.5 h-3.5" />
          <span>3D Organ Challenge ({THREED_CHALLENGE_TARGETS.length} Targets)</span>
        </button>
      </div>

      {/* ==================== TAB 1: KNOWLEDGE QUIZ ==================== */}
      {tabMode === 'knowledge' && (
        <div className="space-y-6">
          {/* Category Filter + Live Score */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0B1325] border border-slate-800 rounded-lg">
              {QUIZ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="text-xs font-mono-data text-slate-300">
              Live Score: <span className="text-white font-bold">{correctCount}/{questions.length}</span>
            </div>
          </div>

          {submitted ? (
            <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-cyan-500/15 border border-cyan-500/40 flex items-center justify-center shrink-0">
                    <Award className="w-7 h-7 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs font-mono-data text-cyan-400">ASSESSMENT COMPLETE</div>
                    <h3 className="text-2xl font-bold text-white mt-0.5">
                      You scored {correctCount} out of {questions.length} ({percentage}%)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      {percentage >= 80
                        ? 'Strong command of Engineering Biology Module 3 organ systems and bio-designs.'
                        : percentage >= 60
                        ? 'Solid foundation. Review missed concepts in the Organ and Device explorers.'
                        : 'Keep exploring the 3D simulator and animations, then retake the quiz to boost your score.'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="px-4 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restart Quiz</span>
                </button>
              </div>

              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {questions.map((q, idx) => {
                  const userAns = answers[q.id];
                  const isCorrect = userAns === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="bg-[#060B16] border border-slate-800 rounded-lg p-4 space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-sm font-medium text-white">
                          <span className="font-mono-data text-slate-400 mr-2">Q{idx + 1}.</span>
                          {q.question}
                        </div>
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 shrink-0">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Correct</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-400 shrink-0">
                            <XCircle className="w-4 h-4" />
                            <span>Incorrect</span>
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400">
                        Correct Answer:{' '}
                        <span className="text-emerald-300 font-medium">
                          {q.options[q.correctIndex]}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{q.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-data text-cyan-400">
                    QUESTION {currentIdx + 1} OF {questions.length} · {currentQuestion.category.toUpperCase()}
                  </span>
                  <span className="font-mono-data text-slate-400">
                    {Math.round(((currentIdx + 1) / questions.length) * 100)}% Progress
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-400 transition-all duration-300"
                    style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                {currentQuestion.question}
              </h3>

              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectOption = currentQuestion.correctIndex === idx;

                  let buttonStyle =
                    'bg-[#060B16] border-slate-800 hover:border-slate-600 text-slate-200';
                  if (hasAnsweredCurrent) {
                    if (isCorrectOption) {
                      buttonStyle = 'bg-emerald-500/15 border-emerald-400 text-white';
                    } else if (isSelected && !isCorrectOption) {
                      buttonStyle = 'bg-rose-500/15 border-rose-400 text-white';
                    } else {
                      buttonStyle = 'bg-[#060B16] border-slate-800/60 text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 ${buttonStyle}`}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-mono-data text-xs text-cyan-400 font-semibold mt-0.5 shrink-0">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="text-sm leading-relaxed">{option}</span>
                      </div>
                      {hasAnsweredCurrent && isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Correct</span>
                        </span>
                      )}
                      {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-rose-400 shrink-0">
                          <XCircle className="w-4 h-4" />
                          <span>Incorrect</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredCurrent && (
                <div className="bg-[#060B16] border border-slate-800 rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <span className="text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Correct Answer
                      </span>
                    ) : (
                      <span className="text-rose-400 flex items-center gap-1.5">
                        <XCircle className="w-4 h-4" />
                        Incorrect — Correct option is {String.fromCharCode(65 + currentQuestion.correctIndex)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="px-3.5 py-2 rounded-lg border border-slate-800 bg-[#060B16] hover:bg-slate-900 text-xs font-medium text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restart Quiz</span>
                </button>

                <button
                  type="button"
                  disabled={!hasAnsweredCurrent}
                  onClick={handleNext}
                  className={`px-5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                    hasAnsweredCurrent
                      ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {currentIdx < questions.length - 1 ? 'Next Question' : 'Finish & View Score'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 2: ORGAN IDENTIFICATION QUIZ ==================== */}
      {tabMode === 'organ-id' && (
        <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          {orgSubmitted ? (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div>
                  <div className="text-xs font-mono-data text-cyan-400">ORGAN IDENTIFICATION COMPLETE</div>
                  <h3 className="text-2xl font-bold text-white mt-0.5">
                    Identified {orgCorrectCount} of {ORGAN_ID_QUIZ_QUESTIONS.length} Organs (
                    {Math.round((orgCorrectCount / ORGAN_ID_QUIZ_QUESTIONS.length) * 100)}%)
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleOrgRestart}
                  className="px-4 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restart Organ Quiz</span>
                </button>
              </div>

              <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                {ORGAN_ID_QUIZ_QUESTIONS.map((q, idx) => {
                  const ok = orgAnswers[q.id] === q.correctIndex;
                  return (
                    <div key={q.id} className="bg-[#060B16] border border-slate-800 rounded-lg p-4 space-y-1.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-sm font-medium text-white">
                          <span className="font-mono-data text-cyan-400 mr-2">#{idx + 1}</span>
                          {q.clue}
                        </div>
                        <span className={`text-xs font-semibold shrink-0 ${ok ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {ok ? 'Correct' : 'Missed'}
                        </span>
                      </div>
                      <div className="text-xs text-emerald-300">
                        Answer: {q.options[q.correctIndex]} ({q.systemLabel})
                      </div>
                      <p className="text-xs text-slate-300">{q.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-data text-cyan-400">
                  CLUE {orgIdx + 1} OF {ORGAN_ID_QUIZ_QUESTIONS.length} · {currentOrgQ.systemLabel.toUpperCase()}
                </span>
                <span className="font-mono-data text-slate-300">
                  Score: <strong className="text-white">{orgCorrectCount}/{ORGAN_ID_QUIZ_QUESTIONS.length}</strong>
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 transition-all duration-300"
                  style={{ width: `${((orgIdx + 1) / ORGAN_ID_QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">
                {currentOrgQ.clue}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentOrgQ.options.map((opt, idx) => {
                  const isSel = selectedOrgOpt === idx;
                  const isCorrect = currentOrgQ.correctIndex === idx;
                  let cls = 'bg-[#060B16] border-slate-800 hover:border-slate-600 text-slate-200';
                  if (hasAnsweredOrg) {
                    if (isCorrect) cls = 'bg-emerald-500/15 border-emerald-400 text-white';
                    else if (isSel) cls = 'bg-rose-500/15 border-rose-400 text-white';
                    else cls = 'bg-[#060B16] border-slate-800/60 text-slate-500';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasAnsweredOrg}
                      onClick={() => handleSelectOrgOpt(idx)}
                      className={`text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-3 ${cls}`}
                    >
                      <span className="text-sm font-medium">{opt}</span>
                      {hasAnsweredOrg && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                      {hasAnsweredOrg && isSel && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredOrg && (
                <div className="bg-[#060B16] border border-slate-800 rounded-xl p-4 space-y-1.5">
                  <div className="text-xs font-semibold">
                    {selectedOrgOpt === currentOrgQ.correctIndex ? (
                      <span className="text-emerald-400">Correct Identification!</span>
                    ) : (
                      <span className="text-rose-400">
                        Not quite — the correct organ is {currentOrgQ.options[currentOrgQ.correctIndex]}.
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{currentOrgQ.explanation}</p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleOrgRestart}
                  className="px-3.5 py-2 rounded-lg border border-slate-800 bg-[#060B16] text-xs font-medium text-slate-300 hover:text-white flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restart</span>
                </button>
                <button
                  type="button"
                  disabled={!hasAnsweredOrg}
                  onClick={handleOrgNext}
                  className={`px-5 py-2.5 rounded-lg text-xs font-semibold ${
                    hasAnsweredOrg
                      ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                      : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  {orgIdx < ORGAN_ID_QUIZ_QUESTIONS.length - 1 ? 'Next Organ Clue' : 'Finish Organ Quiz'}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ==================== TAB 3: 3D ORGAN CHALLENGE ==================== */}
      {tabMode === '3d-challenge' && (
        <div className="space-y-5">
          {challengeFinished ? (
            <div className="bg-[#0B1325] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-xl bg-teal-500/15 border border-teal-500/40 flex items-center justify-center shrink-0">
                    <Crosshair className="w-7 h-7 text-teal-400" />
                  </div>
                  <div>
                    <div className="text-xs font-mono-data text-teal-400">3D ANATOMY CHALLENGE COMPLETE</div>
                    <h3 className="text-2xl font-bold text-white mt-0.5">
                      Located {challengeScore} of {THREED_CHALLENGE_TARGETS.length} Organs ({challengePct}%)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1">
                      Review any missed anatomical landmarks below, then try another round to reach 100%.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleChallengeRestart}
                  className="px-4 py-2.5 rounded-lg bg-teal-400 hover:bg-teal-300 text-slate-950 text-xs font-semibold flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
                {THREED_CHALLENGE_TARGETS.map((t) => {
                  const picked = challengeClickedMap[t.id];
                  const ok = picked === t.organId;
                  const pickedName = picked ? ANATOMY_ORGAN_MAP[picked]?.name : 'Skipped';
                  return (
                    <div key={t.id} className="bg-[#060B16] border border-slate-800 rounded-lg p-4 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white">{t.organName}</span>
                        <span className={`text-xs font-semibold ${ok ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {ok ? 'Found' : `Clicked: ${pickedName}`}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">{t.explanation}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 3D Stage */}
              <div className="lg:col-span-7 space-y-3">
                {/* System Filter Strip for Finding Hidden Deep Organs */}
                <div className="flex flex-wrap items-center gap-1 p-1.5 bg-[#0B1325] border border-slate-800 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setChallengeSystemFilter('all')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                      challengeSystemFilter === 'all'
                        ? 'bg-cyan-500 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    All Systems
                  </button>
                  {SYSTEMS_LIST.map((sys) => (
                    <button
                      key={sys.id}
                      type="button"
                      onClick={() => setChallengeSystemFilter(sys.id)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors ${
                        challengeSystemFilter === sys.id
                          ? 'bg-cyan-500 text-slate-950 font-semibold'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {sys.shortName}
                    </button>
                  ))}
                </div>

                <HumanBody3D
                  selectedOrganId={hasAttemptedTarget ? currentTarget.organId : ''}
                  onSelectOrgan={handleChallengeOrganClick}
                  activeSystem={challengeSystemFilter}
                  sexMode={challengeSexMode}
                  hiddenOrgans={new Set()}
                  challengeMode={true}
                  heightClass="h-[520px] lg:h-[580px]"
                />
              </div>

              {/* Right Target Clue & Feedback Panel */}
              <div className="lg:col-span-5 bg-[#0B1325] border border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono-data text-teal-400">
                    TARGET {challengeIdx + 1} OF {THREED_CHALLENGE_TARGETS.length}
                  </span>
                  <span className="font-mono-data text-slate-300">
                    Score: <strong className="text-white">{challengeScore}/{THREED_CHALLENGE_TARGETS.length}</strong>
                  </span>
                </div>

                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-400 transition-all duration-300"
                    style={{ width: `${((challengeIdx + 1) / THREED_CHALLENGE_TARGETS.length) * 100}%` }}
                  />
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-mono-data text-slate-400 uppercase">
                    Click this organ on the 3D body:
                  </div>
                  <p className="text-base sm:text-lg font-semibold text-white leading-snug">
                    {currentTarget.clue}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="px-3 py-1.5 rounded-lg border border-slate-700 bg-[#060B16] text-xs font-medium text-slate-300 hover:text-white flex items-center gap-1.5"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setChallengeSexMode((s) => (s === 'female' ? 'male' : 'female'))}
                    className="px-3 py-1.5 rounded-lg border border-slate-700 bg-[#060B16] text-xs font-medium text-slate-300 hover:text-white"
                  >
                    Mode: {challengeSexMode === 'female' ? 'Female' : 'Male'}
                  </button>
                </div>

                {showHint && (
                  <div className="bg-[#060B16] border border-cyan-500/30 rounded-lg p-3 text-xs text-cyan-200">
                    <strong className="text-cyan-400">Hint: </strong>
                    {currentTarget.hint}
                  </div>
                )}

                {hasAttemptedTarget ? (
                  <div
                    className={`rounded-xl border p-4 space-y-2 ${
                      isTargetCorrect
                        ? 'bg-emerald-500/10 border-emerald-500/40'
                        : 'bg-rose-500/10 border-rose-500/40'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {isTargetCorrect ? (
                        <span className="text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          Correct! You found the {currentTarget.organName}.
                        </span>
                      ) : (
                        <span className="text-rose-400 flex items-center gap-1.5">
                          <XCircle className="w-4 h-4" />
                          You clicked {clickedOrganData?.name || clickedForTarget}.
                        </span>
                      )}
                    </div>
                    {!isTargetCorrect && (
                      <div className="text-xs text-amber-200">
                        Target highlighted in 3D: <strong>{currentTarget.organName}</strong> ({SYSTEMS_META[currentTarget.system].name}).
                      </div>
                    )}
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {currentTarget.explanation}
                    </p>
                  </div>
                ) : (
                  <div className="bg-[#060B16] border border-slate-800 rounded-xl p-4 text-xs text-slate-400 leading-relaxed">
                    Rotate, zoom, toggle X-Ray / Internal view, or use the system filter strip above the 3D model, then click directly on the matching organ.
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={handleChallengeRestart}
                    className="px-3.5 py-2 rounded-lg border border-slate-800 bg-[#060B16] text-xs font-medium text-slate-300 hover:text-white flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restart</span>
                  </button>
                  <button
                    type="button"
                    disabled={!hasAttemptedTarget}
                    onClick={handleChallengeNext}
                    className={`px-5 py-2.5 rounded-lg text-xs font-semibold ${
                      hasAttemptedTarget
                        ? 'bg-teal-400 hover:bg-teal-300 text-slate-950'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {challengeIdx < THREED_CHALLENGE_TARGETS.length - 1
                      ? 'Next Target'
                      : 'Finish 3D Challenge'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
