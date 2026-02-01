# Monaco Mermaid NG Demo

A complete React demonstration application showcasing all features of the `monaco-mermaid-ng` package.

## Features Demonstrated

### 1. Syntax Highlighting
Full syntax highlighting support for **22+ Mermaid diagram types**:

| Category | Diagram Types |
|----------|---------------|
| **Basic** | Flowchart, Sequence Diagram, Class Diagram, State Diagram |
| **Data** | ER Diagram, Pie Chart, XY Chart, Quadrant Chart, Sankey, Radar, Treemap |
| **Project** | Gantt Chart, Timeline, Journey, Kanban |
| **Architecture** | C4 Diagram, Requirement Diagram, Architecture, Block, Packet |
| **Other** | Git Graph, Mindmap |

### 2. Editor Themes
Two carefully crafted themes with color-coded tokens:
- **`mermaid`** - Light theme
- **`mermaid-dark`** - Dark theme

Token types with distinct colors:
- `typeKeyword` - Diagram type declarations (purple, bold)
- `keyword` - Language keywords
- `string` - String literals
- `transition` - Arrows and transitions (green, bold)
- `variable` - Node identifiers
- `comment` - Comments (`%%`)
- `number` - Numeric values
- `annotation` - Annotations and stereotypes

### 3. Code Completion
Intelligent completion with snippets for common patterns:

| Snippet | Description |
|---------|-------------|
| `loop` | Sequence diagram loop block |
| `alt` | Alternative path with else |
| `opt` | Optional path |
| `par` | Parallel actions |
| `rect` | Background color region |
| `subgraph` | Flowchart subgraph |
| `class` | Class definition block |
| `state` | State definition block |
| `mindmap` | Full mindmap template |
| `timeline` | Timeline template |
| `quadrantChart` | Quadrant chart template |
| `xychart` | XY chart template |
| `block` | Block diagram template |
| `packet` | Packet diagram template |
| `kanban` | Kanban board template |
| `architecture` | Architecture diagram template |
| `radar` | Radar chart template |
| `treemap` | Treemap template |
| `frontmatter` | YAML configuration |

Plus all Mermaid keywords are available as completions.

### 4. Language Configuration
- **Auto-closing pairs**: `()`, `{}`, `[]`
- **Bracket matching**: Automatic bracket pair highlighting
- **Comments**: Line comments with `%%` syntax

## Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Installation

```bash
# Navigate to demo directory
cd demo

# Install dependencies
npm install

# Start development server
npm run dev
```

The demo will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
demo/
├── src/
│   ├── main.tsx           # React entry point
│   ├── App.tsx            # Main application component
│   ├── App.css            # Application styles
│   ├── diagramExamples.ts # All diagram type examples
│   ├── index.css          # Global styles
│   └── vite-env.d.ts      # Vite type declarations
├── index.html             # HTML template
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript configuration
├── tsconfig.node.json     # Node TypeScript config
└── vite.config.ts         # Vite configuration
```

## Usage in Your Project

```typescript
import * as monaco from 'monaco-editor';
import initMermaidLanguage from 'monaco-mermaid-ng';

// Initialize Monaco Mermaid language support
initMermaidLanguage(monaco);

// Create editor with Mermaid language
const editor = monaco.editor.create(container, {
  language: 'mermaid',
  theme: 'mermaid', // or 'mermaid-dark'
  value: `flowchart TD
    A[Start] --> B[End]`,
});
```

## Dependencies

- **React 18** - UI framework
- **Monaco Editor** - Code editor
- **@monaco-editor/react** - React wrapper for Monaco
- **Mermaid** - Diagram rendering
- **monaco-mermaid-ng** - Language support (this package)
- **Vite** - Build tool

## License

MIT
