interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
}

function CodeEditor({ code, onChange }: CodeEditorProps) {
  return (
    <div className="code-editor">
      <div className="editor-header">
        <span className="editor-title">📝 コードエディタ</span>
      </div>
      <textarea
        className="code-textarea"
        value={code}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        placeholder="ここにコードを書いてね！"
      />
    </div>
  );
}

export default CodeEditor;
