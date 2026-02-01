import { useState, useEffect, useRef, useCallback } from 'react';
import Editor, { OnMount, loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import mermaid from 'mermaid';
import initMermaidLanguage from 'monaco-mermaid-ng';
import { diagramExamples, DiagramExample } from './diagramExamples';
import './App.css';

loader.init().then((monaco) => {
  initMermaidLanguage(monaco);
});

function App() {
  const [code, setCode] = useState(diagramExamples[0].code);
  const [selectedExample, setSelectedExample] = useState<DiagramExample>(
    diagramExamples[0]
  );
  const [theme, setTheme] = useState<'mermaid' | 'mermaid-dark'>('mermaid');
  const [svgOutput, setSvgOutput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showCompletionDemo, setShowCompletionDemo] = useState(false);
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const renderMermaid = useCallback(
    async (mermaidCode: string) => {
      try {
        mermaid.initialize({
          startOnLoad: false,
          theme: theme === 'mermaid-dark' ? 'dark' : 'default',
          securityLevel: 'loose',
        });

        const { svg } = await mermaid.render('mermaid-preview', mermaidCode);
        setSvgOutput(svg);
        setError(null);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to render diagram'
        );
        setSvgOutput('');
      }
    },
    [theme]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      renderMermaid(code);
    }, 500);
    return () => clearTimeout(timer);
  }, [code, renderMermaid]);

  const handleEditorMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  const handleExampleChange = (example: DiagramExample) => {
    setSelectedExample(example);
    setCode(example.code);
  };

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'mermaid' ? 'mermaid-dark' : 'mermaid'));
  };

  const triggerCompletion = () => {
    if (editorRef.current) {
      editorRef.current.trigger('keyboard', 'editor.action.triggerSuggest', {});
      setShowCompletionDemo(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <h1>Monaco Mermaid NG Demo</h1>
          <span className="subtitle">
            Syntax Highlighting & Code Completion for Mermaid
          </span>
        </div>
        <div className="header-right">
          <a
            href="https://github.com/Yash-Singh1/monaco-mermaid"
            target="_blank"
            rel="noopener noreferrer"
            className="github-link"
          >
            GitHub
          </a>
        </div>
      </header>

      <div className="toolbar">
        <div className="toolbar-section">
          <label>Diagram Type:</label>
          <select
            value={selectedExample.name}
            onChange={(e) => {
              const example = diagramExamples.find(
                (ex) => ex.name === e.target.value
              );
              if (example) handleExampleChange(example);
            }}
          >
            {diagramExamples.map((example) => (
              <option key={example.name} value={example.name}>
                {example.name}
              </option>
            ))}
          </select>
        </div>

        <div className="toolbar-section">
          <label>Theme:</label>
          <button onClick={handleThemeToggle} className="theme-toggle">
            {theme === 'mermaid' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>

        <div className="toolbar-section">
          <button
            onClick={() => setShowCompletionDemo(true)}
            className="demo-btn"
          >
            Show Completion Demo
          </button>
        </div>
      </div>

      <div className="main-content">
        <div className="editor-panel">
          <div className="panel-header">
            <h2>Editor</h2>
            <span className="hint">
              Try typing keywords like "loop", "alt", "subgraph" for snippets
            </span>
          </div>
          <div className="editor-container">
            <Editor
              height="100%"
              language="mermaid"
              theme={theme}
              value={code}
              onChange={(value) => setCode(value || '')}
              onMount={handleEditorMount}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 4,
                wordWrap: 'on',
                suggest: {
                  showKeywords: true,
                  showSnippets: true,
                },
              }}
            />
          </div>
        </div>

        <div className="preview-panel">
          <div className="panel-header">
            <h2>Preview</h2>
            <span className="description">{selectedExample.description}</span>
          </div>
          <div className="preview-container" ref={previewRef}>
            {error ? (
              <div className="error-message">
                <strong>Render Error:</strong>
                <pre>{error}</pre>
              </div>
            ) : (
              <div
                className="mermaid-output"
                dangerouslySetInnerHTML={{ __html: svgOutput }}
              />
            )}
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2>Features Demonstrated</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>🎨 Syntax Highlighting</h3>
            <p>
              Full syntax highlighting for 22+ Mermaid diagram types including
              flowcharts, sequence diagrams, class diagrams, and more.
            </p>
          </div>
          <div className="feature-card">
            <h3>🎭 Two Themes</h3>
            <p>
              Light (`mermaid`) and dark (`mermaid-dark`) themes with carefully
              selected colors for all token types.
            </p>
          </div>
          <div className="feature-card">
            <h3>✨ Code Completion</h3>
            <p>
              Intelligent code completion with snippets for common diagram
              structures like loops, alternatives, subgraphs, and more.
            </p>
          </div>
          <div className="feature-card">
            <h3>🔧 Language Configuration</h3>
            <p>
              Auto-closing pairs for brackets, parentheses, and braces. Line
              comments with `%%` syntax.
            </p>
          </div>
        </div>
      </div>

      <div className="diagram-types-section">
        <h2>Supported Diagram Types ({diagramExamples.length})</h2>
        <div className="diagram-types-grid">
          {diagramExamples.map((example) => (
            <button
              key={example.name}
              className={`diagram-type-btn ${
                selectedExample.name === example.name ? 'active' : ''
              }`}
              onClick={() => handleExampleChange(example)}
            >
              {example.name}
            </button>
          ))}
        </div>
      </div>

      {showCompletionDemo && (
        <div
          className="modal-overlay"
          onClick={() => setShowCompletionDemo(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Code Completion Demo</h3>
            <p>
              Monaco Mermaid NG provides intelligent code completion with snippets.
            </p>
            <h4>Available Snippets:</h4>
            <ul>
              <li>
                <code>loop</code> - Sequence diagram loop
              </li>
              <li>
                <code>alt</code> - Alternative path
              </li>
              <li>
                <code>opt</code> - Optional path
              </li>
              <li>
                <code>par</code> - Parallel actions
              </li>
              <li>
                <code>rect</code> - Background color region
              </li>
              <li>
                <code>subgraph</code> - Flowchart subgraph
              </li>
              <li>
                <code>class</code> - Class definition
              </li>
              <li>
                <code>state</code> - State definition
              </li>
              <li>
                <code>mindmap</code> - Full mindmap template
              </li>
              <li>
                <code>timeline</code> - Timeline template
              </li>
              <li>
                <code>quadrantChart</code> - Quadrant chart template
              </li>
              <li>
                <code>xychart</code> - XY chart template
              </li>
              <li>
                <code>block</code> - Block diagram template
              </li>
              <li>
                <code>packet</code> - Packet diagram template
              </li>
              <li>
                <code>kanban</code> - Kanban board template
              </li>
              <li>
                <code>architecture</code> - Architecture diagram template
              </li>
              <li>
                <code>radar</code> - Radar chart template
              </li>
              <li>
                <code>treemap</code> - Treemap template
              </li>
              <li>
                <code>frontmatter</code> - YAML configuration
              </li>
              <li>...and all Mermaid keywords!</li>
            </ul>
            <div className="modal-actions">
              <button onClick={triggerCompletion}>
                Open Completion in Editor
              </button>
              <button onClick={() => setShowCompletionDemo(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>
          Monaco Mermaid NG - Monaco language support for MermaidJS |{' '}
          <a
            href="https://mermaid.js.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mermaid Documentation
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
