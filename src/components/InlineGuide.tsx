import { useState } from 'react';
import type { Step } from '../types';

interface InlineGuideProps {
  step: Step;
  code: string;
}

function InlineGuide({ step, code }: InlineGuideProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  if (!step.pairProgramming) return null;

  const { currentTask, nextSteps } = step.pairProgramming;
  const guidanceSteps = nextSteps;

  // コードの進捗を簡易的に判定
  const codeLines = code.split('\n').filter(line => line.trim().length > 0).length;
  const progressPercentage = Math.min((codeLines / 15) * 100, 100);

  // 現在のステップを判定（進捗に基づいて）
  const currentStepIndex = Math.min(
    Math.floor((progressPercentage / 100) * guidanceSteps.length),
    guidanceSteps.length - 1
  );

  if (isCollapsed) {
    return (
      <div className="inline-guide inline-guide-collapsed">
        <button
          className="guide-toggle-btn"
          onClick={() => setIsCollapsed(false)}
        >
          💡 ガイドを表示
        </button>
      </div>
    );
  }

  return (
    <div className="inline-guide">
      <div className="inline-guide-header">
        <div className="guide-title">
          <span className="guide-icon">🤖</span>
          <span className="guide-text">ペアプロガイド</span>
        </div>
        <button
          className="guide-collapse-btn"
          onClick={() => setIsCollapsed(true)}
        >
          ✕
        </button>
      </div>

      <div className="inline-guide-content">
        <div className="current-task">
          <div className="task-label">
            <span className="task-emoji">🎯</span>
            <strong>今やること</strong>
          </div>
          <p className="task-text">{currentTask}</p>
        </div>

        <div className="progress-section">
          <div className="progress-label">進捗</div>
          <div className="progress-bar-inline">
            <div
              className="progress-fill-inline"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="progress-text">{Math.round(progressPercentage)}%</div>
        </div>

        <div className="next-step-section">
          <div className="step-label">
            <span className="step-emoji">📝</span>
            <strong>次の手順</strong>
          </div>
          <div className="current-instruction">
            {guidanceSteps[currentStepIndex]}
          </div>
        </div>

        <div className="all-steps-section">
          <details>
            <summary className="steps-summary">全ての手順を見る</summary>
            <ol className="steps-list-inline">
              {guidanceSteps.map((stepText: string, index: number) => (
                <li
                  key={index}
                  className={index <= currentStepIndex ? 'step-completed' : 'step-pending'}
                >
                  {stepText}
                  {index <= currentStepIndex && <span className="check-mark"> ✓</span>}
                </li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </div>
  );
}

export default InlineGuide;
