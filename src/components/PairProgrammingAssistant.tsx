import { useState, useEffect } from 'react';
import type { Step } from '../types';

interface PairProgrammingAssistantProps {
  step: Step;
  currentCode: string;
  isEnabled: boolean;
}

function PairProgrammingAssistant({ step, currentCode, isEnabled }: PairProgrammingAssistantProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [showEncouragement, setShowEncouragement] = useState(false);

  // ペアプログラミング情報がない場合は表示しない
  if (!isEnabled || !step.pairProgramming) {
    return null;
  }

  const { currentTask, nextSteps, codeToWrite, visualAid } = step.pairProgramming;

  // コードの進捗を分析
  const analyzeProgress = () => {
    const codeLines = currentCode.trim().split('\n').filter(line => line.trim());
    const targetLines = codeToWrite.trim().split('\n').filter(line => line.trim());
    const progress = Math.min(100, (codeLines.length / targetLines.length) * 100);
    return Math.round(progress);
  };

  const progress = analyzeProgress();

  // 励ましのメッセージを定期的に表示
  useEffect(() => {
    if (progress > 0 && progress < 100) {
      const timer = setTimeout(() => {
        setShowEncouragement(true);
        setTimeout(() => setShowEncouragement(false), 3000);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  const encouragementMessages = [
    'いい調子！そのまま続けよう！',
    'すごい！順調だね！',
    'よくできてるよ！',
    '完璧！その調子！',
  ];

  return (
    <div className="pair-programming-assistant">
      <div className="assistant-header">
        <div className="assistant-avatar">👨‍💻</div>
        <div className="assistant-title">
          <h3>ナビゲーター（先輩）</h3>
          <p className="assistant-subtitle">一緒にコードを書こう！</p>
        </div>
      </div>

      <div className="current-task">
        <div className="task-label">
          <span className="task-icon">🎯</span>
          <strong>今やること</strong>
        </div>
        <p className="task-description">{currentTask}</p>
      </div>

      <div className="next-steps">
        <div className="steps-label">
          <span className="steps-icon">📝</span>
          <strong>具体的な手順</strong>
        </div>
        <ol className="steps-list">
          {nextSteps.map((stepText, index) => (
            <li
              key={index}
              className={`step-item ${index === currentStepIndex ? 'active' : ''} ${
                index < currentStepIndex ? 'completed' : ''
              }`}
            >
              {index < currentStepIndex && <span className="check-icon">✓</span>}
              {stepText}
            </li>
          ))}
        </ol>
        <div className="step-navigation">
          <button
            className="step-nav-btn"
            onClick={() => setCurrentStepIndex(Math.max(0, currentStepIndex - 1))}
            disabled={currentStepIndex === 0}
          >
            ← 前へ
          </button>
          <button
            className="step-nav-btn"
            onClick={() => setCurrentStepIndex(Math.min(nextSteps.length - 1, currentStepIndex + 1))}
            disabled={currentStepIndex === nextSteps.length - 1}
          >
            次へ →
          </button>
        </div>
      </div>

      <div className="code-example">
        <div className="example-label">
          <span className="example-icon">💡</span>
          <strong>書くべきコードの例</strong>
        </div>
        <pre className="example-code">
          <code>{codeToWrite}</code>
        </pre>
      </div>

      {visualAid && (
        <div className="visual-aid">
          <div className="visual-label">
            <span className="visual-icon">🎨</span>
            <strong>図解</strong>
          </div>
          <div className={`visual-content visual-${visualAid.type}`}>
            <pre>{visualAid.content}</pre>
          </div>
        </div>
      )}

      <div className="progress-section">
        <div className="progress-label">
          <span className="progress-icon">📊</span>
          <strong>進捗状況</strong>
        </div>
        <div className="progress-bar-container">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          >
            {progress > 10 && <span className="progress-text">{progress}%</span>}
          </div>
        </div>
      </div>

      {showEncouragement && (
        <div className="encouragement-popup">
          <span className="encouragement-icon">🎉</span>
          {encouragementMessages[Math.floor(Math.random() * encouragementMessages.length)]}
        </div>
      )}
    </div>
  );
}

export default PairProgrammingAssistant;
