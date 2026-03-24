# `monaco-mermaid`

Package for MermaidJS syntax highlighting implemented in the Monaco Editor.

## Usage

The ID of the language created will be `mermaid`. There will also be two themes that extend the base themes of `vs` and `vs-dark` named `mermaid` and `mermaid-dark` respectively.

```js
import initEditor from 'monaco-mermaid';

initEditor(monacoEditor); // Defines required themes and languages on given `monacoEditor`
```

## Links

[![Hypercommit](https://img.shields.io/badge/Hypercommit-DB2475)](https://hypercommit.com/monaco-mermaid)
