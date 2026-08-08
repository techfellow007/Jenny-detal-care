import React, { useState } from 'react';
import { QUIZ_QUESTIONS, RECOMMENDATIONS } from '../data/quizData';
import { Sparkles, ArrowRight, RotateCcw, Calendar, CheckCircle2, Award } from 'lucide-react';

export default function SmileQuiz({ onOpenBooking }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentStep];

  const handleSelectOption = (optionValue) => {
    const updatedAnswers = { ...answers, [currentQ.id]: optionValue };
    setAnswers(updatedAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers({});
    setCompleted(false);
  };

  const primaryGoal = answers[1] || 'whitening';
  const recommendation = RECOMMENDATIONS[primaryGoal] || RECOMMENDATIONS.whitening;

  return (
    <section id="quiz" className="section-padding" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={16} />
            <span>Interactive Assessment</span>
          </div>
          <h2 className="section-title">1-Minute Dental Health & Smile Quiz</h2>
          <p className="section-subtitle">
            Answer 3 quick questions to receive a personalized treatment recommendation tailored to your specific dental goals.
          </p>
        </div>

        <div className="quiz-card">
          {!completed ? (
            <>
              {/* Progress Bar */}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                <span>Question {currentStep + 1} of {QUIZ_QUESTIONS.length}</span>
                <span>{Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100)}% Complete</span>
              </div>
              <div className="quiz-progress">
                <div
                  className="quiz-progress-bar"
                  style={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', marginTop: '1rem' }}>
                {currentQ.question}
              </h3>

              <div className="quiz-options">
                {currentQ.options.map((opt, idx) => (
                  <button
                    key={idx}
                    className={`quiz-option-btn ${answers[currentQ.id] === opt.value ? 'selected' : ''}`}
                    onClick={() => handleSelectOption(opt.value)}
                  >
                    <div style={{ flexGrow: 1 }}>{opt.label}</div>
                    <ArrowRight size={18} color="var(--primary)" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem auto'
                }}
              >
                <Award size={36} />
              </div>

              <span className="section-tag" style={{ marginBottom: '1rem' }}>
                {recommendation.badge}
              </span>

              <h3 style={{ fontSize: '1.75rem', margin: '0.75rem 0' }}>
                {recommendation.title}
              </h3>

              <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '520px', margin: '0 auto 2rem auto' }}>
                {recommendation.description}
              </p>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-secondary" onClick={handleReset}>
                  <RotateCcw size={16} />
                  Retake Quiz
                </button>
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => onOpenBooking(recommendation.serviceId, recommendation.doctorId)}
                >
                  <Calendar size={18} />
                  Book Recommended Care
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
