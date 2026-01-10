import { useRef, useEffect, useState } from 'react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  suggestion?: string;
}

function CodeEditor({ code, onChange, suggestion }: CodeEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);
  const [cursorLine, setCursorLine] = useState(1);

  // VS Code Dark+と全く同じ色
  const VS_CODE_COLORS = {
    keyword: '#C586C0',      // 紫（function, const, etc）
    string: '#CE9178',       // オレンジ
    comment: '#6A9955',      // 緑
    number: '#B5CEA8',       // 淡い緑
    function: '#DCDCAA',     // 黄色
    variable: '#9CDCFE',     // 水色
    jsx: '#4EC9B0',          // 青緑
    punctuation: '#D4D4D4',  // 灰色
  };

  // シンタックスハイライト
  const highlightCode = (codeStr: string) => {
    let result = codeStr
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br/>');

    // コメント（最優先）
    result = result.replace(
      /(\/\/[^\n]*)/g,
      `<span style="color: ${VS_CODE_COLORS.comment}; font-style: italic;">$1</span>`
    );

    // 文字列（コメント内でない場合）
    result = result.replace(
      /(['"`])([^'"`]*?)\1/g,
      `<span style="color: ${VS_CODE_COLORS.string};">$1$2$1</span>`
    );

    // JSXタグ
    result = result.replace(
      /&lt;(\/?)(div|span|h1|h2|h3|h4|h5|h6|p|a|ul|ol|li|button|input|form|label|img|br|hr)[^&]*?&gt;/gi,
      (match) => `<span style="color: ${VS_CODE_COLORS.jsx};">${match}</span>`
    );

    // React関数
    result = result.replace(
      /\b(useState|useEffect|useRef|useMemo|useCallback|useContext|useReducer|map|filter|forEach|push|pop|shift|unshift|slice|splice|concat|join|toString)\b/g,
      `<span style="color: ${VS_CODE_COLORS.function};">$1</span>`
    );

    // キーワード
    result = result.replace(
      /\b(function|const|let|var|return|if|else|for|while|do|switch|case|break|continue|default|class|extends|import|export|from|as|new|this|super|try|catch|finally|throw|async|await|typeof|instanceof|delete|void|null|undefined|true|false)\b/g,
      `<span style="color: ${VS_CODE_COLORS.keyword}; font-weight: 600;">$1</span>`
    );

    // 数値
    result = result.replace(
      /\b(\d+)\b/g,
      `<span style="color: ${VS_CODE_COLORS.number};">$1</span>`
    );

    return result;
  };

  // シンタックスハイライトを更新
  useEffect(() => {
    if (highlightRef.current) {
      highlightRef.current.innerHTML = highlightCode(code + '\n');
    }
  }, [code]);

  // スクロール同期
  const handleScroll = () => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  // カーソル位置追跡
  const handleCursorChange = () => {
    if (textareaRef.current) {
      const position = textareaRef.current.selectionStart;
      const textBeforeCursor = code.substring(0, position);
      const lineNumber = textBeforeCursor.split('\n').length;
      setCursorLine(lineNumber);
    }
  };

  const lines = code.split('\n');
  const lineCount = Math.max(lines.length, 20);

  return (
    <div className="code-editor">
      <div className="editor-header">
        <span className="editor-title">📝 コードエディタ</span>
        <span className="editor-info">行: {cursorLine} / {lines.length}</span>
      </div>

      <div className="editor-container">
        {/* 行番号 */}
        <div className="line-numbers">
          {Array.from({ length: lineCount }, (_, i) => (
            <div
              key={i + 1}
              className={`line-number ${i + 1 === cursorLine ? 'active-line' : ''}`}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* コード入力エリア */}
        <div className="editor-content-wrapper">
          {/* 背景：シンタックスハイライト */}
          <pre
            ref={highlightRef}
            className="syntax-highlight-layer"
            aria-hidden="true"
          />

          {/* 前面：透明なテキストエリア */}
          <textarea
            ref={textareaRef}
            className="code-input-layer"
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onScroll={handleScroll}
            onKeyUp={handleCursorChange}
            onClick={handleCursorChange}
            spellCheck={false}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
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
