import React, { useRef, useEffect } from 'react';
import './FormattedTextEditor.css';

const FormattedTextEditor = ({ value, onChange, placeholder }) => {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const handleInput = (e) => {
    const newContent = e.target.innerHTML;
    if (onChange) {
      onChange(newContent);
    }
  };

  const handleKeyDown = (e) => {
    // Handle Ctrl+B or Cmd+B for bold
    if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
      e.preventDefault();
      document.execCommand('bold', false, null);
    }
  };

  const handleBold = () => {
    document.execCommand('bold', false, null);
    editorRef.current.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text');
    document.execCommand('insertText', false, text);
  };

  return (
    <div className="formatted-text-editor">
      <div className="toolbar">
        <button
          type="button"
          className="toolbar-button"
          onClick={handleBold}
          title="Bold (Ctrl+B)"
        >
          <strong>B</strong>
        </button>
      </div>
      <div
        ref={editorRef}
        className="editor-content"
        contentEditable
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        data-placeholder={placeholder || "Write your rules here..."}
      />
    </div>
  );
};

export default FormattedTextEditor;

