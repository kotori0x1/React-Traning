import { useRef, useEffect, useState } from 'react';

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  suggestion?: string;
}

function CodeEditor({ code, onChange, suggestion }: CodeEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [cursorLine, setCursorLine] = useState(1);

  // シンタックスハイライト用のコード処理
  const highlightCode = (codeStr: string) => {
    let highlighted = codeStr
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // コメント（最初に処理）
    highlighted = highlighted.replace(
      /(\/\/.*$)/gm,
      '<span style="color: #6a9955; font-style: italic;">$1</span>'
    );

    // 文字列
    highlighted = highlighted.replace(
      /(['"`])((?:(?!\1).)*)\1/g,
      '<span style="color: #ce9178;">$1$2$1</span>'
    );

    // キーワード
    highlighted = highlighted.replace(
      /\b(function|const|let|var|return|import|export|from|default|if|else|for|while|class|extends|new|this|super)\b/g,
      '<span style="color: #c586c0; font-weight: 600;">$1</span>'
    );

    // 数値
    highlighted = highlighted.replace(
      /\b(\d+)\b/g,
      '<span style="color: #b5cea8;">$1</span>'
    );

    // 関数名（useStateなど）
    highlighted = highlighted.replace(
      /\b(useState|useEffect|useRef|useMemo|useCallback|map|filter|push|pop)\b/g,
      '<span style="color: #dcdcaa;">$1</span>'
    );

    // JSXタグ
    highlighted = highlighted.replace(
      /&lt;(\/?)([A-Za-z][A-Za-z0-9]*)/g,
      '&lt;$1<span style="color: #4ec9b0;">$2</span>'
    );

    // HTML要素
    highlighted = highlighted.replace(
      /&lt;(\/?)(div|span|h1|h2|h3|p|input|button|ul|li|form)\b/g,
      '&lt;$1<span style="color: #4ec9b0;">$2</span>'
    );

    return highlighted;
  };

  // contentEditableの内容を更新
  useEffect(() => {
    if (editorRef.current && editorRef.current.textContent !== code) {
      const selection = window.getSelection();
      const range = selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : null;
      const offset = range ? range.startOffset : 0;

      editorRef.current.innerHTML = highlightCode(code || '');

      // カーソル位置を復元
      if (range && editorRef.current.firstChild) {
        try {
          const newRange = document.createRange();
          const textNode = findTextNode(editorRef.current, offset);
          if (textNode && textNode.textContent) {
            newRange.setStart(textNode, Math.min(offset, textNode.textContent.length));
            newRange.collapse(true);
            selection?.removeAllRanges();
            selection?.addRange(newRange);
          }
        } catch (e) {
          // カーソル位置の復元に失敗した場合は無視
        }
      }
    }
  }, [code]);

  // テキストノードを見つける
  const findTextNode = (node: Node, offset: number): Node | null => {
    if (node.nodeType === Node.TEXT_NODE) {
      return node;
    }
    for (let i = 0; i < node.childNodes.length; i++) {
      const result = findTextNode(node.childNodes[i], offset);
      if (result) return result;
    }
    return null;
  };

  // 入力処理
  const handleInput = () => {
    if (editorRef.current) {
      const newCode = editorRef.current.textContent || '';
      onChange(newCode);

      // 行番号を更新
      const lines = newCode.split('\n');
      setCursorLine(lines.length);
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

        {/* コード入力エリア（contentEditable） */}
        <div className="editor-content">
          <div
            ref={editorRef}
            className="code-editable"
            contentEditable
            onInput={handleInput}
            spellCheck={false}
            suppressContentEditableWarning
            dangerouslySetInnerHTML={{ __html: highlightCode(code || '') }}
          />
          {!code && suggestion && (
            <div className="editor-placeholder">
              {suggestion || "ここにコードを書いてね！"}
            </div>
          )}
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
