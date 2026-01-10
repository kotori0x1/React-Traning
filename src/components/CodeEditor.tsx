import { useState, useRef, useEffect } from 'react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  suggestion?: string; // 次に書くべきコードのサジェスト
}

function CodeEditor({ code, onChange, suggestion }: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [cursorLine, setCursorLine] = useState(1);

  // カーソル位置の行を追跡
  const handleCursorChange = () => {
    if (textareaRef.current) {
      const position = textareaRef.current.selectionStart;
      const textBeforeCursor = code.substring(0, position);
      const lineNumber = textBeforeCursor.split('\n').length;
      setCursorLine(lineNumber);
    }
  };

  useEffect(() => {
    handleCursorChange();
  }, [code]);

  // シンタックスハイライト用のコード処理
  const highlightCode = (codeStr: string) => {
    return codeStr
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      // キーワード
      .replace(/\b(function|const|let|var|return|import|export|from|default|if|else|for|while)\b/g, '<span class="keyword">$1</span>')
      // 文字列
      .replace(/(['"`])(.*?)\1/g, '<span class="string">$1$2$1</span>')
      // コメント
      .replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>')
      // 数値
      .replace(/\b(\d+)\b/g, '<span class="number">$1</span>')
      // 関数名
      .replace(/\b([a-zA-Z_]\w*)\s*\(/g, '<span class="function">$1</span>(')
      // JSXタグ
      .replace(/&lt;(\/?[A-Z]\w*)&gt;/g, '&lt;<span class="jsx-tag">$1</span>&gt;');
  };

  const lines = code.split('\n');
  const lineCount = lines.length;

  return (
    <div className="code-editor">
      <div className="editor-header">
        <span className="editor-title">📝 コードエディタ</span>
        <span className="editor-info">行: {cursorLine} / {lineCount}</span>
      </div>

      <div className="editor-container">
        {/* 行番号 */}
        <div className="line-numbers">
          {Array.from({ length: Math.max(lineCount, 20) }, (_, i) => (
            <div
              key={i + 1}
              className={`line-number ${i + 1 === cursorLine ? 'active-line' : ''}`}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* コード入力エリア */}
        <div className="editor-content">
          {/* シンタックスハイライト表示（背景） */}
          <div
            className="syntax-highlight"
            dangerouslySetInnerHTML={{ __html: highlightCode(code || ' ') }}
            aria-hidden="true"
          />

          {/* 実際のテキストエリア */}
          <textarea
            ref={textareaRef}
            className="code-textarea-overlay"
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onKeyUp={handleCursorChange}
            onClick={handleCursorChange}
            spellCheck={false}
            placeholder={suggestion || "ここにコードを書いてね！"}
          />
        </div>
      </div>

      {/* サジェスト表示 */}
      {suggestion && code.length < 10 && (
        <div className="editor-suggestion">
          💡 次に書くこと: <span className="suggestion-text">{suggestion}</span>
        </div>
      )}
    </div>
  );
}

export default CodeEditor;
