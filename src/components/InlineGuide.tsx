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
    const codeLines = code.split('\n').filter(line => line.trim().length > 0);

    // キーワードベースの進捗判定
    const hasFunction = /function\s+\w+/.test(code) || /const\s+\w+\s*=\s*\(/.test(code);
    const hasReturn = /return\s+/.test(code);
    const hasJSX = /<[A-Z]\w*/.test(code);
    const hasUseState = /useState/.test(code);
    const hasEventHandler = /onClick|onChange|onSubmit/.test(code);

    let completedSteps = 0;

    // ステップごとのキーワードマッチング
    if (guidanceSteps.length > 0) {
      // 関数定義があれば最初のステップ完了
      if (hasFunction) completedSteps++;

      // useStateがあれば次のステップ
      if (hasUseState && completedSteps >= 1) completedSteps++;

      // JSXがあれば次のステップ
      if (hasJSX && completedSteps >= 2) completedSteps++;

      // returnがあれば次のステップ
      if (hasReturn && completedSteps >= 3) completedSteps++;

      // イベントハンドラがあれば次のステップ
      if (hasEventHandler && completedSteps >= 4) completedSteps++;

      // コード行数による追加判定
      if (codeLines.length >= 10 && completedSteps >= 5) completedSteps++;
      if (codeLines.length >= 20 && completedSteps >= 6) completedSteps++;
    }

    const currentStepIndex = Math.min(completedSteps, guidanceSteps.length - 1);
    const progressPercentage = Math.min(
      ((completedSteps + 1) / guidanceSteps.length) * 100,
      100
    );

    return { currentStepIndex, progressPercentage, codeLines: codeLines.length };
  };

  const { currentStepIndex, progressPercentage, codeLines } = analyzeCodeProgress();

  // 現在のコードの役割を分析
  const analyzeCurrentRole = () => {
    if (codeLines < 3) return '🚀 コンポーネントの基礎を作成中';
    if (/useState/.test(code)) return '📊 状態管理を実装中';
    if (/<[A-Z]\w*/.test(code)) return '🎨 UIを構築中';
    if (/onClick|onChange/.test(code)) return '⚡ イベント処理を追加中';
    if (/map\(/.test(code)) return '🔄 リストレンダリングを実装中';
    return '✍️ コードを書いています';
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
