import type * as Monaco from 'monaco-editor';

export default (monacoEditor: typeof Monaco): void => {
  monacoEditor.languages.register({ id: 'mermaid' });

  const requirementDiagrams = [
    'requirement',
    'functionalRequirement',
    'interfaceRequirement',
    'performanceRequirement',
    'physicalRequirement',
    'designConstraint',
  ];

  const keywords: Record<
    string,
    {
      typeKeywords: string[];
      blockKeywords: string[];
      keywords: string[];
    }
  > = {
    flowchart: {
      typeKeywords: ['flowchart', 'flowchart-v2', 'flowchart-elk', 'graph'],
      blockKeywords: ['subgraph', 'end'],
      keywords: [
        'TB',
        'TD',
        'BT',
        'RL',
        'LR',
        'click',
        'call',
        'href',
        '_self',
        '_blank',
        '_parent',
        '_top',
        'linkStyle',
        'style',
        'classDef',
        'class',
        'direction',
        'interpolate',
      ],
    },
    sequenceDiagram: {
      typeKeywords: ['sequenceDiagram'],
      blockKeywords: [
        'alt',
        'par',
        'and',
        'loop',
        'else',
        'end',
        'rect',
        'opt',
        'alt',
        'rect',
      ],
      keywords: [
        'participant',
        'as',
        'Note',
        'note',
        'right of',
        'left of',
        'over',
        'activate',
        'deactivate',
        'autonumber',
        'title',
        'actor',
        'accDescription',
        'link',
        'links',
      ],
    },
    classDiagram: {
      typeKeywords: ['classDiagram', 'classDiagram-v2'],
      blockKeywords: ['class'],
      keywords: [
        'link',
        'click',
        'callback',
        'call',
        'href',
        'cssClass',
        'direction',
        'TB',
        'BT',
        'RL',
        'LR',
        'title',
        'accDescription',
        'order',
      ],
    },
    stateDiagram: {
      typeKeywords: ['stateDiagram', 'stateDiagram-v2'],
      blockKeywords: ['state', 'note', 'end'],
      keywords: [
        'state',
        'as',
        'hide empty description',
        'direction',
        'TB',
        'BT',
        'RL',
        'LR',
      ],
    },
    erDiagram: {
      typeKeywords: ['erDiagram'],
      blockKeywords: [],
      keywords: ['title', 'accDescription'],
    },
    journey: {
      typeKeywords: ['journey'],
      blockKeywords: ['section'],
      keywords: ['title'],
    },
    info: {
      typeKeywords: ['info'],
      blockKeywords: [],
      keywords: ['showInfo'],
    },
    gantt: {
      typeKeywords: ['gantt'],
      blockKeywords: [],
      keywords: [
        'title',
        'dateFormat',
        'axisFormat',
        'todayMarker',
        'section',
        'excludes',
        'inclusiveEndDates',
      ],
    },
    requirementDiagram: {
      typeKeywords: ['requirement', 'requirementDiagram'],
      blockKeywords: requirementDiagrams.concat('element'),
      keywords: [],
    },
    gitGraph: {
      typeKeywords: ['gitGraph'],
      blockKeywords: [],
      keywords: [
        'accTitle',
        'accDescr',
        'commit',
        'cherry-pick',
        'branch',
        'merge',
        'reset',
        'checkout',
        'LR',
        'BT',
        'id',
        'msg',
        'type',
        'tag',
        'NORMAL',
        'REVERSE',
        'HIGHLIGHT',
      ],
    },
    pie: {
      typeKeywords: ['pie'],
      blockKeywords: [],
      keywords: ['title', 'showData', 'title', 'accDescription'],
    },
    c4Diagram: {
      typeKeywords: [
        'C4Context',
        'C4Container',
        'C4Component',
        'C4Dynamic',
        'C4Deployment',
      ],
      blockKeywords: [
        'Boundary',
        'Enterprise_Boundary',
        'System_Boundary',
        'Container_Boundary',
        'Node',
        'Node_L',
        'Node_R',
      ],
      keywords: [
        'title',
        'accDescription',
        'direction',
        'TB',
        'BT',
        'RL',
        'LR',
        'Person_Ext',
        'Person',
        'SystemQueue_Ext',
        'SystemDb_Ext',
        'System_Ext',
        'SystemQueue',
        'SystemDb',
        'System',
        'ContainerQueue_Ext',
        'ContainerDb_Ext',
        'Container_Ext',
        'ContainerQueue',
        'ContainerDb',
        'Container',
        'ComponentQueue_Ext',
        'ComponentDb_Ext',
        'Component_Ext',
        'ComponentQueue',
        'ComponentDb',
        'Component',
        'Deployment_Node',
        'Rel',
        'BiRel',
        'Rel_Up',
        'Rel_U',
        'Rel_Down',
        'Rel_D',
        'Rel_Left',
        'Rel_L',
        'Rel_Right',
        'Rel_R',
        'Rel_Back',
        'RelIndex',
      ],
    },
    mindmap: {
      typeKeywords: ['mindmap'],
      blockKeywords: [],
      keywords: ['root', 'icon', 'class'],
    },
    timeline: {
      typeKeywords: ['timeline'],
      blockKeywords: ['section'],
      keywords: ['title', 'accDescription'],
    },
    sankey: {
      typeKeywords: ['sankey', 'sankey-beta'],
      blockKeywords: [],
      keywords: [],
    },
    quadrantChart: {
      typeKeywords: ['quadrantChart'],
      blockKeywords: [],
      keywords: [
        'title',
        'x-axis',
        'y-axis',
        'quadrant-1',
        'quadrant-2',
        'quadrant-3',
        'quadrant-4',
        'classDef',
      ],
    },
    xychart: {
      typeKeywords: ['xychart-beta', 'xychart'],
      blockKeywords: [],
      keywords: [
        'title',
        'x-axis',
        'y-axis',
        'line',
        'bar',
        'horizontal',
        'vertical',
      ],
    },
    block: {
      typeKeywords: ['block-beta', 'block'],
      blockKeywords: ['block', 'end'],
      keywords: ['columns', 'space', 'style', 'classDef', 'class'],
    },
    packet: {
      typeKeywords: ['packet-beta', 'packet'],
      blockKeywords: [],
      keywords: [],
    },
    kanban: {
      typeKeywords: ['kanban'],
      blockKeywords: [],
      keywords: ['assigned', 'ticket', 'priority'],
    },
    architecture: {
      typeKeywords: ['architecture-beta', 'architecture'],
      blockKeywords: [],
      keywords: [
        'group',
        'service',
        'junction',
        'cloud',
        'database',
        'disk',
        'internet',
        'server',
        'in',
      ],
    },
    radar: {
      typeKeywords: ['radar-beta', 'radar'],
      blockKeywords: [],
      keywords: [
        'title',
        'axis',
        'curve',
        'showLegend',
        'max',
        'min',
        'graticule',
        'ticks',
        'circle',
        'polygon',
      ],
    },
    treemap: {
      typeKeywords: ['treemap-beta', 'treemap'],
      blockKeywords: [],
      keywords: ['classDef', 'class'],
    },
  };

  const configDirectiveHandler = [
    /^\s*%%(?={)/,
    {
      token: 'string',
      next: '@configDirective',
      nextEmbedded: 'javascript',
    },
  ] as Monaco.languages.IShortMonarchLanguageRule1;

  // Register a tokens provider for the mermaid language
  monacoEditor.languages.setMonarchTokensProvider('mermaid', {
    ...Object.entries(keywords)
      .map((entry) =>
        Object.fromEntries(
          Object.entries(entry[1]).map((deepEntry) => [
            entry[0] + deepEntry[0][0].toUpperCase() + deepEntry[0].slice(1),
            deepEntry[1],
          ])
        )
      )
      .reduce(
        (overallKeywords, nextKeyword) => ({
          ...overallKeywords,
          ...nextKeyword,
        }),
        {}
      ),
    tokenizer: {
      root: [
        [/^\s*gitGraph/m, 'typeKeyword', 'gitGraph'],
        [/^\s*info/m, 'typeKeyword', 'info'],
        [/^\s*pie/m, 'typeKeyword', 'pie'],
        [
          /^\s*(flowchart|flowchart-v2|flowchart-elk|graph)/m,
          'typeKeyword',
          'flowchart',
        ],
        [/^\s*sequenceDiagram/, 'typeKeyword', 'sequenceDiagram'],
        [/^\s*classDiagram(-v2)?/, 'typeKeyword', 'classDiagram'],
        [/^\s*journey/, 'typeKeyword', 'journey'],
        [/^\s*gantt/, 'typeKeyword', 'gantt'],
        [/^\s*stateDiagram(-v2)?/, 'typeKeyword', 'stateDiagram'],
        [/^\s*er(Diagram)?/, 'typeKeyword', 'erDiagram'],
        [/^\s*requirement(Diagram)?/, 'typeKeyword', 'requirementDiagram'],
        [
          /^\s*(C4Context|C4Container|C4Component|C4Dynamic|C4Deployment)/m,
          'typeKeyword',
          'c4Diagram',
        ],
        [/^\s*mindmap/m, 'typeKeyword', 'mindmap'],
        [/^\s*timeline/m, 'typeKeyword', 'timeline'],
        [/^\s*sankey(-beta)?/m, 'typeKeyword', 'sankey'],
        [/^\s*quadrantChart/m, 'typeKeyword', 'quadrantChart'],
        [/^\s*xychart(-beta)?/m, 'typeKeyword', 'xychart'],
        [/^\s*block(-beta)?/m, 'typeKeyword', 'block'],
        [/^\s*packet(-beta)?/m, 'typeKeyword', 'packet'],
        [/^\s*kanban/m, 'typeKeyword', 'kanban'],
        [/^\s*architecture(-beta)?/m, 'typeKeyword', 'architecture'],
        [/^\s*radar(-beta)?/m, 'typeKeyword', 'radar'],
        [/^\s*treemap(-beta)?/m, 'typeKeyword', 'treemap'],
        [
          /^---$/,
          { token: 'keyword', next: '@frontmatter', nextEmbedded: 'yaml' },
        ],
        configDirectiveHandler,
        [/%%[^${].*$/, 'comment'],
      ],
      frontmatter: [
        [/^---$/, { token: 'keyword', next: '@pop', nextEmbedded: '@pop' }],
      ],
      configDirective: [
        [/%%$/, { token: 'string', next: '@pop', nextEmbedded: '@pop' }],
      ],
      gitGraph: [
        configDirectiveHandler,
        [/option(?=s)/, { token: 'typeKeyword', next: 'optionsGitGraph' }],
        [
          /(accTitle|accDescr)(\s*:)(\s*[^\r\n]+$)/,
          ['keyword', 'delimiter.bracket', 'string'],
        ],
        [
          /(^\s*branch)(.*?)(\s+order)(:\s*)(\d+\s*$)/,
          ['keyword', 'variable', 'keyword', 'delimiter.bracket', 'number'],
        ],
        [/".*?"/, 'string'],
        [
          /(^\s*)(branch|reset|merge|checkout)(\s*\S+)/m,
          ['delimiter.bracket', 'keyword', 'variable'],
        ],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@gitGraphBlockKeywords': 'typeKeyword',
              '@gitGraphKeywords': 'keyword',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
        [/\^/, 'delimiter.bracket'],
      ],
      optionsGitGraph: [
        [
          /s$/,
          {
            token: 'typeKeyword',
            nextEmbedded: 'json',
          },
        ],
        ['end', { token: 'typeKeyword', next: '@pop', nextEmbedded: '@pop' }],
      ],
      info: [
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@infoBlockKeywords': 'typeKeyword',
              '@infoKeywords': 'keyword',
            },
          },
        ],
      ],
      pie: [
        configDirectiveHandler,
        [/(title|accDescription)(.*$)/, ['keyword', 'string']],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@pieBlockKeywords': 'typeKeyword',
              '@pieKeywords': 'keyword',
            },
          },
        ],
        [/".*?"/, 'string'],
        [/\s*\d+/, 'number'],
        [/:/, 'delimiter.bracket'],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      flowchart: [
        configDirectiveHandler,
        [/[ox]?(--+|==+)[ox]/, 'transition'],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@flowchartBlockKeywords': 'typeKeyword',
              '@flowchartKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/\|+.+?\|+/, 'string'],
        [/\[+(\\.+?[\\/]|\/.+?[/\\])\]+/, 'string'],
        [/[[>]+[^\]|[]+?\]+/, 'string'],
        [/{+.+?}+/, 'string'],
        [/\(+.+?\)+/, 'string'],
        [/-\.+->?/, 'transition'],
        [
          /(-[-.])([^->][^-]+?)(-{3,}|-{2,}>|\.-+>)/,
          ['transition', 'string', 'transition'],
        ],
        [/(==+)([^=]+?)(={3,}|={2,}>)/, ['transition', 'string', 'transition']],
        [/<?(--+|==+)>|===+|---+/, 'transition'],
        [/:::/, 'transition'],
        [/[;&]/, 'delimiter.bracket'],
        [/".*?"/, 'string'],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      sequenceDiagram: [
        configDirectiveHandler,
        [/(title:?|accDescription)([^\r\n;]*$)/, ['keyword', 'string']],
        [/(autonumber)([^\r\n\S]+off[^\r\n\S]*$)/, ['keyword', 'keyword']],
        [
          /(autonumber)([^\r\n\S]+\d+[^\r\n\S]+\d+[^\r\n\S]*$)/,
          ['keyword', 'number'],
        ],
        [/(autonumber)([^\r\n\S]+\d+[^\r\n\S]*$)/, ['keyword', 'number']],
        [
          /(link\s+)(.*?)(:)(\s*.*?)(\s*@)(\s*[^\r\n;]+)/,
          [
            'keyword',
            'variable',
            'delimiter.bracket',
            'string',
            'delimiter.bracket',
            'string',
          ],
        ],
        [
          /((?:links|properties)\s+)([^\r\n:]*?)(:\s+)/,
          [
            { token: 'keyword' },
            { token: 'variable' },
            {
              token: 'delimiter.bracket',
              nextEmbedded: 'javascript',
              next: '@sequenceDiagramLinksProps',
            },
          ],
        ],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@sequenceDiagramBlockKeywords': 'typeKeyword',
              '@sequenceDiagramKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/(--?>?>|--?[)x])[+-]?/, 'transition'],
        [/(:)([^:\n]*?$)/, ['delimiter.bracket', 'string']],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      sequenceDiagramLinksProps: [
        // [/^:/, { token: 'delimiter.bracket', nextEmbedded: 'json' }],
        [
          /$|;/,
          { nextEmbedded: '@pop', next: '@pop', token: 'delimiter.bracket' },
        ],
      ],
      classDiagram: [
        configDirectiveHandler,
        [/(^\s*(?:title|accDescription))(\s+.*$)/, ['keyword', 'string']],
        [
          /(\*|<\|?|o|)(--|\.\.)(\*|\|?>|o|)([ \t]*[a-zA-Z]+[ \t]*)(:)(.*?$)/,
          [
            'transition',
            'transition',
            'transition',
            'variable',
            'delimiter.bracket',
            'string',
          ],
        ],
        [/(?!class\s)([a-zA-Z]+)(\s+[a-zA-Z]+)/, ['type', 'variable']],
        [/(\*|<\|?|o)?(--|\.\.)(\*|\|?>|o)?/, 'transition'],
        [/^\s*class\s(?!.*\{)/, 'keyword'],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@classDiagramBlockKeywords': 'typeKeyword',
              '@classDiagramKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
        [
          /(<<)(.+?)(>>)/,
          ['delimiter.bracket', 'annotation', 'delimiter.bracket'],
        ],
        [/".*?"/, 'string'],
        [/:::/, 'transition'],
        [/:|\+|-|#|~|\*\s*$|\$\s*$|\(|\)|{|}/, 'delimiter.bracket'],
      ],
      journey: [
        configDirectiveHandler,
        [/(title)(.*)/, ['keyword', 'string']],
        [/(section)(.*)/, ['typeKeyword', 'string']],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@journeyBlockKeywords': 'typeKeyword',
              '@journeyKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [
          /(^\s*.+?)(:)(.*?)(:)(.*?)([,$])/,
          [
            'string',
            'delimiter.bracket',
            'number',
            'delimiter.bracket',
            'variable',
            'delimiter.bracket',
          ],
        ],
        [/,/, 'delimiter.bracket'],
        [/(^\s*.+?)(:)([^:]*?)$/, ['string', 'delimiter.bracket', 'variable']],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      gantt: [
        configDirectiveHandler,
        [/(title)(.*)/, ['keyword', 'string']],
        [/(section)(.*)/, ['typeKeyword', 'string']],
        [/^\s*([^:\n]*?)(:)/, ['string', 'delimiter.bracket']],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@ganttBlockKeywords': 'typeKeyword',
              '@ganttKeywords': 'keyword',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
        [/:/, 'delimiter.bracket'],
      ],
      stateDiagram: [
        configDirectiveHandler,
        [/note[^:]*$/, { token: 'typeKeyword', next: 'stateDiagramNote' }],
        ['hide empty description', 'keyword'],
        [/^\s*state\s(?!.*\{)/, 'keyword'],
        [/(<<)(fork|join|choice)(>>)/, 'annotation'],
        [
          /(\[\[)(fork|join|choice)(]])/,
          ['delimiter.bracket', 'annotation', 'delimiter.bracket'],
        ],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@stateDiagramBlockKeywords': 'typeKeyword',
              '@stateDiagramKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/".*?"/, 'string'],
        [/(:)([^:\n]*?$)/, ['delimiter.bracket', 'string']],
        [/{|}/, 'delimiter.bracket'],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
        [/-->/, 'transition'],
        [/\[.*?]/, 'string'],
      ],
      stateDiagramNote: [
        [/^\s*end note$/, { token: 'typeKeyword', next: '@pop' }],
        [/.*/, 'string'],
      ],
      erDiagram: [
        configDirectiveHandler,
        [/(title|accDescription)(.*$)/, ['keyword', 'string']],
        [/[}|][o|](--|\.\.)[o|][{|]/, 'transition'],
        [/".*?"/, 'string'],
        [/(:)(.*?$)/, ['delimiter.bracket', 'string']],
        [/:|{|}/, 'delimiter.bracket'],
        [/([a-zA-Z]+)(\s+[a-zA-Z]+)/, ['type', 'variable']],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
        [/[a-zA-Z_-][\w$]*/, 'variable'],
      ],
      requirementDiagram: [
        configDirectiveHandler,
        [/->|<-|-/, 'transition'],
        [/(\d+\.)*\d+/, 'number'],
        [
          /[a-zA-Z_-][\w$]*/,
          {
            cases: {
              '@requirementDiagramBlockKeywords': 'typeKeyword',
              '@default': 'variable',
            },
          },
        ],
        [/:|{|}|\//, 'delimiter.bracket'],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
        [/".*?"/, 'string'],
      ],
      c4Diagram: [
        configDirectiveHandler,
        [/(title|accDescription)(.*$)/, ['keyword', 'string']],
        [/\(/, { token: 'delimiter.bracket', next: 'c4DiagramParenthesis' }],
        [
          /[a-zA-Z_-][\w$]*/,
          {
            cases: {
              '@c4DiagramBlockKeywords': 'typeKeyword',
              '@c4DiagramKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      c4DiagramParenthesis: [
        [/,/, 'delimiter.bracket'],
        [/\)/, { next: '@pop', token: 'delimiter.bracket' }],
        [/[^,)]/, 'string'],
      ],
      mindmap: [
        configDirectiveHandler,
        [/::icon\(.*?\)/, 'annotation'],
        [/:::[\w]+/, 'annotation'],
        [/\(\(.*?\)\)/, 'string'], // cloud shape
        [/\(.*?\)/, 'string'], // rounded square
        [/\[.*?\]/, 'string'], // square
        [/\{\{.*?\}\}/, 'string'], // hexagon
        [/\)\).*?\(\(/, 'string'], // bang shape
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@mindmapKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      timeline: [
        configDirectiveHandler,
        [/(title)(.*)/, ['keyword', 'string']],
        [/(section)(.*)/, ['typeKeyword', 'string']],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
        [/:/, 'delimiter.bracket'],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@timelineBlockKeywords': 'typeKeyword',
              '@timelineKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
      ],
      sankey: [
        configDirectiveHandler,
        [/"[^"]*"/, 'string'],
        [/'[^']*'/, 'string'],
        [/,/, 'delimiter.bracket'],
        [/[\d.]+/, 'number'],
        [/[a-zA-Z][\w\s]*(?=,)/, 'variable'],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      quadrantChart: [
        configDirectiveHandler,
        [/(title)(.*)/, ['keyword', 'string']],
        [
          /(x-axis|y-axis)(\s+)(.+?)(-->)(.+)/,
          ['keyword', '', 'string', 'transition', 'string'],
        ],
        [/(x-axis|y-axis)(\s+)(.*)/, ['keyword', '', 'string']],
        [/(quadrant-[1-4])(\s+)(.*)/, ['keyword', '', 'string']],
        [/(classDef)(\s+)(\w+)(.*)/, ['keyword', '', 'type', 'string']],
        [
          /(\w+)(:::)(\w+)(:)(\s*\[)([^\]]+)(\])/,
          [
            'variable',
            'transition',
            'type',
            'delimiter.bracket',
            'delimiter.bracket',
            'number',
            'delimiter.bracket',
          ],
        ],
        [
          /(\w[\w\s]*?)(:)(\s*\[)([^\]]+)(\])/,
          [
            'variable',
            'delimiter.bracket',
            'delimiter.bracket',
            'number',
            'delimiter.bracket',
          ],
        ],
        [/[\d.]+/, 'number'],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      xychart: [
        configDirectiveHandler,
        [/(title)(\s+)(".*?"|[^\n]+)/, ['keyword', '', 'string']],
        [
          /(x-axis)(\s+)(".*?"|[\w]+)(\s+)(\d+)(\s*)(-->)(\s*)(\d+)/,
          [
            'keyword',
            '',
            'string',
            '',
            'number',
            '',
            'transition',
            '',
            'number',
          ],
        ],
        [
          /(x-axis|y-axis)(\s+)(".*?"|[\w]+)(\s*)(\[)([^\]]+)(\])/,
          [
            'keyword',
            '',
            'string',
            '',
            'delimiter.bracket',
            'string',
            'delimiter.bracket',
          ],
        ],
        [/(x-axis|y-axis)(\s+)(".*?"|.*)/, ['keyword', '', 'string']],
        [
          /(line|bar)(\s*)(\[)([^\]]+)(\])/,
          ['keyword', '', 'delimiter.bracket', 'number', 'delimiter.bracket'],
        ],
        [/".*?"/, 'string'],
        [/\[.*?\]/, 'string'],
        [/[\d.+-]+/, 'number'],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@xychartKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      block: [
        configDirectiveHandler,
        [/(columns)(\s+)(\d+)/, ['keyword', '', 'number']],
        [/(space)(:\d+)?/, ['keyword', 'number']],
        [/(style|classDef)(\s+)(\w+)(.*)/, ['keyword', '', 'type', 'string']],
        [
          /(class)(\s+)(\w+)(\s+)(\w+)/,
          ['keyword', '', 'variable', '', 'type'],
        ],
        [
          /(\w+)(\s*)(\[)(".*?")(\])/,
          ['variable', '', 'delimiter.bracket', 'string', 'delimiter.bracket'],
        ],
        [
          /(\w+)(\s*)(\(\()(".*?")(\)\))/,
          ['variable', '', 'delimiter.bracket', 'string', 'delimiter.bracket'],
        ],
        [
          /(\w+)(\s*)(\(\[)(".*?")(\]\))/,
          ['variable', '', 'delimiter.bracket', 'string', 'delimiter.bracket'],
        ],
        [
          /(\w+)(\s*)(\[\[)(".*?")(\]\])/,
          ['variable', '', 'delimiter.bracket', 'string', 'delimiter.bracket'],
        ],
        [/--+>|<--+|--+/, 'transition'],
        [/".*?"/, 'string'],
        [/:\d+/, 'number'],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@blockBlockKeywords': 'typeKeyword',
              '@blockKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      packet: [
        configDirectiveHandler,
        [
          /(\d+)(-\d+)?(:)(\s*)(".*?")/,
          ['number', 'number', 'delimiter.bracket', '', 'string'],
        ],
        [
          /(\+\d+)(:)(\s*)(".*?")/,
          ['number', 'delimiter.bracket', '', 'string'],
        ],
        [/".*?"/, 'string'],
        [/\d+/, 'number'],
        [/:/, 'delimiter.bracket'],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      kanban: [
        configDirectiveHandler,
        [/(@\{)/, { token: 'delimiter.bracket', next: '@kanbanMetadata' }],
        [
          /(\w+)(\s*)(\[)([^\]]+)(\])/,
          ['variable', '', 'delimiter.bracket', 'string', 'delimiter.bracket'],
        ],
        [/\[.*?\]/, 'string'],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@kanbanKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      kanbanMetadata: [
        [/\}/, { token: 'delimiter.bracket', next: '@pop' }],
        [/(assigned|ticket|priority)(:)/, ['keyword', 'delimiter.bracket']],
        [/'[^']*'|"[^"]*"/, 'string'],
        [/,/, 'delimiter.bracket'],
        [/[^,}'":]+/, 'string'],
      ],
      architecture: [
        configDirectiveHandler,
        [/(group|service|junction)(\s+)(\w+)/, ['keyword', '', 'variable']],
        [
          /(\()(\w+)(:\w+)?(\))/,
          [
            'delimiter.bracket',
            'annotation',
            'annotation',
            'delimiter.bracket',
          ],
        ],
        [
          /(\[)([^\]]+)(\])/,
          ['delimiter.bracket', 'string', 'delimiter.bracket'],
        ],
        [/(in)(\s+)(\w+)/, ['keyword', '', 'variable']],
        [/:{[TBLR]}/, 'annotation'],
        [/:[TBLR]/, 'annotation'],
        [/<?(--+)>?/, 'transition'],
        [/\{group\}/, 'annotation'],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@architectureKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      radar: [
        configDirectiveHandler,
        [/(title)(.*)/, ['keyword', 'string']],
        [/(axis)(\s+)(.*)/, ['keyword', '', 'variable']],
        [
          /(curve)(\s+)(\w+)(\s*)(\[)?"?([^\]"{}]+)"?(\])?/,
          [
            'keyword',
            '',
            'variable',
            '',
            'delimiter.bracket',
            'string',
            'delimiter.bracket',
          ],
        ],
        [
          /(curve)(\s+)(\w+)(\s*)(\{)([^}]+)(\})/,
          [
            'keyword',
            '',
            'variable',
            '',
            'delimiter.bracket',
            'number',
            'delimiter.bracket',
          ],
        ],
        [/(showLegend)(\s+)(true|false)/, ['keyword', '', 'keyword']],
        [/(max|min|ticks)(\s+)(\d+)/, ['keyword', '', 'number']],
        [/(graticule)(\s+)(circle|polygon)/, ['keyword', '', 'keyword']],
        [/\{[^}]+\}/, 'number'],
        [/\[[^\]]+\]/, 'string'],
        [/"[^"]*"/, 'string'],
        [/[\d.]+/, 'number'],
        [
          /[a-zA-Z][\w$]*/,
          {
            cases: {
              '@radarKeywords': 'keyword',
              '@default': 'variable',
            },
          },
        ],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
      treemap: [
        configDirectiveHandler,
        [/(classDef)(\s+)(\w+)(.*)/, ['keyword', '', 'type', 'string']],
        [/(:::)(\w+)/, ['transition', 'type']],
        [
          /"([^"]+)"(\s*)(:)(\s*)(\d+)/,
          ['string', '', 'delimiter.bracket', '', 'number'],
        ],
        [/"[^"]*"/, 'string'],
        [/:\s*\d+/, 'number'],
        [/\d+/, 'number'],
        [/%%[^$]([^%]*(?!%%$)%?)*$/, 'comment'],
      ],
    },
  });

  monacoEditor.editor.defineTheme('mermaid-dark', {
    base: 'vs-dark',
    inherit: true,
    colors: {},
    rules: [
      { token: 'typeKeyword', foreground: '9650c8', fontStyle: 'bold' },
      { token: 'transition', foreground: '008800', fontStyle: 'bold' },
      { token: 'identifier', foreground: '9cdcfe' },
    ],
  });

  monacoEditor.editor.defineTheme('mermaid', {
    base: 'vs',
    inherit: true,
    colors: {},
    rules: [
      { token: 'typeKeyword', foreground: '9650c8', fontStyle: 'bold' },
      { token: 'keyword', foreground: '649696' },
      { token: 'custom-error', foreground: 'ff0000', fontStyle: 'bold' },
      { token: 'string', foreground: 'AA8500' },
      { token: 'transition', foreground: '008800', fontStyle: 'bold' },
      { token: 'delimiter.bracket', foreground: '000000', fontStyle: 'bold' },
      { token: 'annotation', foreground: '4b4b96' },
      { token: 'number', foreground: '4b4b96' },
      { token: 'comment', foreground: '888c89' },
      { token: 'variable', foreground: 'A22889' },
      { token: 'type', foreground: '2BDEA8' },
      { token: 'identifier', foreground: '9cdcfe' },
    ],
  });

  // Register a completion item provider for the mermaid language
  monacoEditor.languages.registerCompletionItemProvider('mermaid', {
    provideCompletionItems: (model, position) => {
      const word = model.getWordUntilPosition(position);
      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
      };
      const suggestions = [
        {
          label: 'loop',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['loop ${1:Loop text}', '\t$0', 'end'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Sequence Diagram Loops',
        },
        {
          label: 'alt',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'alt ${1:Describing text}',
            '\t$0',
            'else',
            '\t',
            'end',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Alternative Path',
        },
        {
          label: 'opt',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['opt ${1:Describing text}', '\t$0', 'end'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Optional Path',
        },
        {
          label: 'par',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'par ${1:[Action 1]}',
            '\t$0',
            'and ${2:[Action 2]}',
            '\t',
            'and ${3:[Action 3]}',
            '\t',
            'end',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Parallel Actions',
        },
        {
          label: 'rect',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['rect ${1:rgb(0, 255, 0)}', '\t$0', 'end'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Background Color',
        },
        {
          label: 'subgraph',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['subgraph ${1:title}', '\t$0', 'end'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Subgraph',
        },
        {
          label: 'class',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['class ${1:className} {', '\t$0', '}'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Class',
        },
        {
          label: 'state',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['state ${1:stateName} {', '\t$0', '}'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'State',
        },
        {
          label: 'note',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['note ${1:right of State1}', '\t$0', 'end note'].join(
            '\n'
          ),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'State',
        },
        {
          label: 'section',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['section ${1:Go to work}', '\t$0'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'User-journey Section',
        },
        {
          label: 'element',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['element ${1:test_entity} {', '\t$0', '}'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Requirement Diagram Element',
        },
        {
          label: 'options',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: ['options', '{', '    $0', '}', 'end'].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Git Graph Options',
        },
        {
          label: 'mindmap',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'mindmap',
            '  root((${1:Central Topic}))',
            '    ${2:Topic 1}',
            '      ${3:Subtopic 1}',
            '      ${4:Subtopic 2}',
            '    ${5:Topic 2}',
            '      $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Mindmap Diagram',
        },
        {
          label: 'timeline',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'timeline',
            '    title ${1:History of Events}',
            '    ${2:2023} : ${3:Event 1}',
            '         : ${4:Event 2}',
            '    ${5:2024} : ${6:Event 3}',
            '    $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Timeline Diagram',
        },
        {
          label: 'sankey',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'sankey-beta',
            '',
            '${1:Source1},${2:Target1},${3:100}',
            '${4:Source2},${5:Target2},${6:50}',
            '$0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Sankey Diagram',
        },
        {
          label: 'quadrantChart',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'quadrantChart',
            '    title ${1:Reach and engagement}',
            '    x-axis ${2:Low Reach} --> ${3:High Reach}',
            '    y-axis ${4:Low Engagement} --> ${5:High Engagement}',
            '    quadrant-1 ${6:We should expand}',
            '    quadrant-2 ${7:Need to promote}',
            '    quadrant-3 ${8:Re-evaluate}',
            '    quadrant-4 ${9:May be improved}',
            '    ${10:Campaign A}: [${11:0.3}, ${12:0.6}]',
            '    ${13:Campaign B}: [${14:0.45}, ${15:0.23}]',
            '    $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Quadrant Chart',
        },
        {
          label: 'xychart',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'xychart-beta',
            '    title "${1:Sales Revenue}"',
            '    x-axis [${2:jan, feb, mar, apr, may}]',
            '    y-axis "${3:Revenue (in $)}" ${4:0} --> ${5:10000}',
            '    bar [${6:5000, 6000, 7500, 8200, 9500}]',
            '    line [${7:5000, 6000, 7500, 8200, 9500}]',
            '    $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'XY Chart (Bar/Line)',
        },
        {
          label: 'block',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'block-beta',
            '    columns ${1:3}',
            '    ${2:a}["${3:Block A}"]:${4:2}',
            '    ${5:b}["${6:Block B}"]',
            '    ${7:c}["${8:Block C}"]',
            '    $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Block Diagram',
        },
        {
          label: 'packet',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'packet-beta',
            '    0-15: "${1:Source Port}"',
            '    16-31: "${2:Destination Port}"',
            '    32-63: "${3:Sequence Number}"',
            '    $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Packet Diagram',
        },
        {
          label: 'kanban',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'kanban',
            '    ${1:todo}[${2:Todo}]',
            '        ${3:task1}[${4:Task 1}]',
            '        ${5:task2}[${6:Task 2}]',
            '    ${7:inProgress}[${8:In Progress}]',
            '        ${9:task3}[${10:Task 3}]',
            '    ${11:done}[${12:Done}]',
            '        $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Kanban Board',
        },
        {
          label: 'architecture',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'architecture-beta',
            '    group ${1:api}(cloud)[${2:API}]',
            '',
            '    service ${3:db}(database)[${4:Database}] in ${1:api}',
            '    service ${5:server}(server)[${6:Server}] in ${1:api}',
            '',
            '    ${3:db}:R -- L:${5:server}',
            '    $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Architecture Diagram',
        },
        {
          label: 'radar',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'radar-beta',
            '    title "${1:Performance Metrics}"',
            '    axis ${2:Speed}, ${3:Quality}, ${4:Cost}, ${5:Reliability}, ${6:Flexibility}',
            '    curve ${7:Product A}{${8:80}, ${9:90}, ${10:70}, ${11:85}, ${12:75}}',
            '    curve ${13:Product B}{${14:70}, ${15:80}, ${16:90}, ${17:75}, ${18:85}}',
            '    $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Radar Chart (Spider/Polar Chart)',
        },
        {
          label: 'treemap',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            'treemap-beta',
            '    "${1:Root}"',
            '        "${2:Category A}"',
            '            "${3:Item 1}": ${4:100}',
            '            "${5:Item 2}": ${6:80}',
            '        "${7:Category B}"',
            '            "${8:Item 3}": ${9:120}',
            '            "${10:Item 4}": ${11:60}',
            '    $0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'Treemap Diagram',
        },
        {
          label: 'frontmatter',
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            '---',
            'config:',
            '    theme: ${1|default,dark,forest,neutral,base|}',
            '    look: ${2|classic,handDrawn|}',
            '---',
            '$0',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'YAML Frontmatter Configuration',
        },
        ...keywords.c4Diagram.blockKeywords.map((containerType) => ({
          label: containerType,
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            containerType + ' (${1:boundary_id}, "New Boundary") {',
            '    $0',
            '}',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: 'C4 Diagram ' + containerType + ' Boundary',
        })),
        ...requirementDiagrams.map((requirementDiagramType) => ({
          label: requirementDiagramType,
          kind: monacoEditor.languages.CompletionItemKind.Snippet,
          insertText: [
            requirementDiagramType + ' ${1:test_req} {',
            '\tid: 1',
            '\ttext: the test text.',
            '\trisk: high',
            '\tverifyMethod: test',
            '}',
          ].join('\n'),
          insertTextRules:
            monacoEditor.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          documentation: requirementDiagramType
            .split(/(?=[A-Z])/)
            .map((part) => part[0].toUpperCase() + part.slice(1))
            .join(' '),
        })),
        ...[
          ...new Set(
            Object.values(keywords)
              .map((diagramKeywords) =>
                Object.entries(diagramKeywords)
                  .filter((keywordType) => keywordType[0] !== 'annotations')
                  .map((entry) => entry[1])
              )
              .flat(2)
          ),
        ].map((keyword) => ({
          label: keyword,
          kind: monacoEditor.languages.CompletionItemKind.Keyword,
          insertText: keyword,
        })),
      ];
      return {
        suggestions: suggestions.map((suggestion) => ({
          ...suggestion,
          range,
        })),
      };
    },
  });

  monacoEditor.languages.setLanguageConfiguration('mermaid', {
    autoClosingPairs: [
      {
        open: '(',
        close: ')',
      },
      {
        open: '{',
        close: '}',
      },
      {
        open: '[',
        close: ']',
      },
    ],
    brackets: [
      ['(', ')'],
      ['{', '}'],
      ['[', ']'],
    ],
    comments: {
      lineComment: '%%',
    },
  });
};
