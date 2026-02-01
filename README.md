# monaco-mermaid-ng

[![npm version](https://img.shields.io/npm/v/monaco-mermaid-ng.svg)](https://www.npmjs.com/package/monaco-mermaid-ng)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

[English](#monaco-mermaid-ng) | [中文](./README.zh-CN.md)

Monaco Editor language support for [MermaidJS](https://mermaid.js.org/) - providing syntax highlighting, code completion, and custom themes.

## Features

- **Syntax Highlighting** - Full syntax highlighting for 22+ Mermaid diagram types
- **Two Themes** - Light (`mermaid`) and dark (`mermaid-dark`) themes with carefully selected colors
- **Code Completion** - Intelligent code completion with snippets for common diagram structures
- **Language Configuration** - Auto-closing pairs for brackets, parentheses, and braces
- **YAML Frontmatter** - Support for Mermaid configuration via YAML frontmatter
- **Config Directives** - Support for `%%{init: {...}}%%` configuration directives

## Installation

```bash
npm install monaco-mermaid-ng
# or
yarn add monaco-mermaid-ng
# or
pnpm add monaco-mermaid-ng
```

## Usage

### Basic Setup

```js
import * as monaco from 'monaco-editor';
import initMermaidLanguage from 'monaco-mermaid-ng';

// Initialize Mermaid language support
initMermaidLanguage(monaco);

// Create editor with Mermaid language
const editor = monaco.editor.create(document.getElementById('editor'), {
  value: 'flowchart TD\n    A[Start] --> B[End]',
  language: 'mermaid',
  theme: 'mermaid', // or 'mermaid-dark'
});
```

### With @monaco-editor/react

```tsx
import Editor, { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import initMermaidLanguage from 'monaco-mermaid-ng';

// Initialize before using the editor
loader.init().then((monaco) => {
  initMermaidLanguage(monaco);
});

function App() {
  return (
    <Editor
      height="400px"
      language="mermaid"
      theme="mermaid-dark"
      defaultValue="flowchart TD\n    A[Start] --> B[End]"
    />
  );
}
```

## Supported Diagram Types

| Category | Diagram Types |
|----------|---------------|
| **Flow & Process** | Flowchart, Block Diagram, State Diagram |
| **Sequence & Interaction** | Sequence Diagram, Journey |
| **Structure** | Class Diagram, ER Diagram, Requirement Diagram |
| **Project Management** | Gantt Chart, Timeline, Kanban |
| **Data Visualization** | Pie Chart, Quadrant Chart, XY Chart, Sankey, Radar Chart, Treemap |
| **Hierarchy** | Mindmap |
| **Architecture** | C4 Diagram (Context, Container, Component, Dynamic, Deployment), Architecture Diagram |
| **Technical** | Git Graph, Packet Diagram |

## Themes

### Light Theme (`mermaid`)

Based on Monaco's `vs` theme with optimized colors for Mermaid syntax.

### Dark Theme (`mermaid-dark`)

Based on Monaco's `vs-dark` theme with optimized colors for Mermaid syntax.

```js
// Switch themes dynamically
monaco.editor.setTheme('mermaid');      // Light theme
monaco.editor.setTheme('mermaid-dark'); // Dark theme
```

## Code Completion & Snippets

The package provides intelligent code completion including:

- **Diagram Type Keywords** - All diagram type declarations (flowchart, sequenceDiagram, classDiagram, etc.)
- **Block Keywords** - Structural keywords (subgraph, loop, alt, state, etc.)
- **Diagram-specific Keywords** - Keywords specific to each diagram type
- **Snippets** - Ready-to-use templates for common patterns:
  - `loop` - Sequence diagram loop
  - `alt` - Alternative path
  - `opt` - Optional path
  - `par` - Parallel actions
  - `rect` - Background color region
  - `subgraph` - Flowchart subgraph
  - `class` - Class definition
  - `state` - State definition
  - `frontmatter` - YAML configuration block
  - Full diagram templates for mindmap, timeline, quadrantChart, xychart, block, packet, kanban, architecture, radar, treemap

## API

### `initMermaidLanguage(monaco)`

Initializes Mermaid language support on the given Monaco instance.

**Parameters:**

- `monaco` - The Monaco Editor instance (`typeof Monaco`)

**Effects:**

- Registers `mermaid` language
- Registers Monarch tokenizer for syntax highlighting
- Defines `mermaid` (light) and `mermaid-dark` themes
- Registers completion item provider
- Registers language configuration (comments, brackets)

## Examples

### Flowchart

```mermaid
flowchart TD
    A[Start] --> B{Is it?}
    B -->|Yes| C[OK]
    B -->|No| D[End]
```

### Sequence Diagram

```mermaid
sequenceDiagram
    participant Alice
    participant Bob
    Alice->>Bob: Hello Bob!
    Bob-->>Alice: Hi Alice!
```

### With YAML Frontmatter

```mermaid
---
config:
    theme: forest
    look: handDrawn
---
flowchart LR
    A[Start] --> B[End]
```

## Demo

Check out the [demo](./demo) folder for a complete working example with live preview.

## License

MIT
