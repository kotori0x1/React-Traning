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

  // より正確なコードの進捗判定
  const analyzeCodeProgress = () => {
    // 実際のステップ内容に基づいた具体的な検出
    const hasH1Tag = /<h1[^>]*>.*?<\/h1>/i.test(code);
    const hasInputTag = /<input[^>]*>/i.test(code);
    const hasButtonTag = /<button[^>]*>.*?<\/button>/i.test(code);
    const hasUseState = /useState/.test(code);
    const hasTodosArray = /\[.*\]/.test(code) && /useState/.test(code);
    const hasOnChange = /onChange\s*=/.test(code);
    const hasOnClick = /onClick\s*=/.test(code);
    const hasMapFunction = /\.map\s*\(/.test(code);

    let completedSteps = 0;

    // ステップごとの具体的な検出
    if (guidanceSteps.length > 0) {
      // ステップ1: h1タグがある
      if (hasH1Tag) {
        completedSteps = 1;
      }

      // ステップ2: inputタグがある
      if (hasInputTag && completedSteps >= 1) {
        completedSteps = 2;
      }

      // ステップ3: buttonタグがある
      if (hasButtonTag && completedSteps >= 2) {
        completedSteps = 3;
      }

      // ステップ4: useStateがある
      if (hasUseState && completedSteps >= 3) {
        completedSteps = 4;
      }

      // ステップ5: onChangeがある
      if (hasOnChange && completedSteps >= 4) {
        completedSteps = 5;
      }

      // ステップ6: onClickがある
      if (hasOnClick && completedSteps >= 5) {
        completedSteps = 6;
      }

      // ステップ7: map関数がある
      if (hasMapFunction && completedSteps >= 6) {
        completedSteps = 7;
      }

      // ステップ8: todosの配列とmapの組み合わせ
      if (hasTodosArray && hasMapFunction && completedSteps >= 7) {
        completedSteps = 8;
      }
    }

    const currentStepIndex = Math.min(completedSteps, guidanceSteps.length - 1);
    const progressPercentage = Math.min(
      (completedSteps / guidanceSteps.length) * 100,
      100
    );

    return { currentStepIndex, progressPercentage };
  };

  const { currentStepIndex, progressPercentage } = analyzeCodeProgress();

  // 現在のコードの役割を分析
  const analyzeCurrentRole = () => {
    // より具体的な検出順序
    if (/\.map\s*\(/.test(code) && /<li[^>]*>/i.test(code)) {
      return '🔄 リストレンダリングを実装中';
    }
    if (/onClick\s*=/.test(code) || /onChange\s*=/.test(code)) {
      return '⚡ イベント処理を追加中';
    }
    if (/useState/.test(code) && /\[.*\]/.test(code)) {
      return '📊 配列の状態管理を実装中';
    }
    if (/useState/.test(code)) {
      return '📊 状態管理を実装中';
    }
    if (/<button[^>]*>/i.test(code)) {
      return '🎨 ボタンUIを追加中';
    }
    if (/<input[^>]*>/i.test(code)) {
      return '🎨 入力欄UIを作成中';
    }
    if (/<h1[^>]*>/i.test(code)) {
      return '📝 タイトルを表示中';
    }
    return '🚀 コードを書き始めましょう';
  };

  const currentRole = analyzeCurrentRole();

  if (isCollapsed) {
    return (
      <div className="inline-guide inline-guide-collapsed">
        <button
          className="guide-toggle-btn"
          onClick={() => setIsCollapsed(false)}
        >
          💡 ガイドを表示 ({Math.round(progressPercentage)}%)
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
        {/* 現在の役割表示 */}
        <div className="current-role">
          <div className="role-label">
            <span className="role-emoji">✨</span>
            <strong>今の作業</strong>
          </div>
          <p className="role-text">{currentRole}</p>
        </div>

        {/* 現在のタスク */}
        <div className="current-task">
          <div className="task-label">
            <span className="task-emoji">🎯</span>
            <strong>今やること</strong>
          </div>
          <p className="task-text">{currentTask}</p>
        </div>

        {/* 進捗セクション */}
        <div className="progress-section">
          <div className="progress-label">進捗</div>
          <div className="progress-bar-inline">
            <div
              className="progress-fill-inline"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="progress-text">
            {Math.round(progressPercentage)}% (ステップ {currentStepIndex + 1} / {guidanceSteps.length})
          </div>
        </div>

        {/* 次の手順 */}
        <div className="next-step-section">
          <div className="step-label">
            <span className="step-emoji">📝</span>
            <strong>次の手順</strong>
          </div>
          <div className="current-instruction">
            {guidanceSteps[currentStepIndex]}
          </div>
        </div>

        {/* 全手順 */}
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
                  {index < currentStepIndex && <span className="check-mark"> ✓</span>}
                  {index === currentStepIndex && <span className="current-mark"> ⟵ 今ここ</span>}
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
