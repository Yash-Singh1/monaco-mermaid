export interface DiagramExample {
  name: string;
  code: string;
  description: string;
}

export const diagramExamples: DiagramExample[] = [
  {
    name: 'Flowchart',
    description: 'Flow diagrams with nodes and edges',
    code: `flowchart TD
    A[Start] --> B{Is it?}
    B -->|Yes| C[OK]
    C --> D[Rethink]
    D --> B
    B ---->|No| E[End]

    subgraph sub1 [Sub Process]
        C --> F[Process 1]
        F --> G[Process 2]
    end`,
  },
  {
    name: 'Sequence Diagram',
    description: 'Interaction diagrams showing message flow',
    code: `sequenceDiagram
    participant Alice
    participant Bob
    participant John

    Alice->>+John: Hello John, how are you?
    Alice->>+Bob: Hi Bob!

    loop Healthcheck
        John->>John: Fight against hypochondria
    end

    Note right of John: Rational thoughts!

    John-->>-Alice: Great!
    Bob-->>-Alice: I'm fine, thanks!

    alt Success
        Alice->>Bob: Congrats!
    else Failure
        Alice->>Bob: Try again
    end`,
  },
  {
    name: 'Class Diagram',
    description: 'UML class diagrams with relationships',
    code: `classDiagram
    class Animal {
        +String name
        +int age
        +makeSound()
    }

    class Dog {
        +String breed
        +bark()
        +fetch()
    }

    class Cat {
        +String color
        +meow()
        +scratch()
    }

    Animal <|-- Dog : extends
    Animal <|-- Cat : extends

    class Owner {
        +String name
        +adopt(Animal animal)
    }

    Owner "1" --> "*" Animal : owns`,
  },
  {
    name: 'State Diagram',
    description: 'State machine diagrams',
    code: `stateDiagram-v2
    [*] --> Still
    Still --> [*]
    Still --> Moving
    Moving --> Still
    Moving --> Crash
    Crash --> [*]

    state Moving {
        [*] --> Slow
        Slow --> Fast
        Fast --> Slow
    }

    note right of Moving
        Multiple speeds possible
    end note`,
  },
  {
    name: 'ER Diagram',
    description: 'Entity Relationship diagrams',
    code: `erDiagram
    CUSTOMER ||--o{ ORDER : places
    CUSTOMER {
        string name
        string custNumber
        string sector
    }
    ORDER ||--|{ LINE-ITEM : contains
    ORDER {
        int orderNumber
        string deliveryAddress
    }
    LINE-ITEM {
        string productCode
        int quantity
        float pricePerUnit
    }
    PRODUCT ||--o{ LINE-ITEM : "ordered in"`,
  },
  {
    name: 'Journey',
    description: 'User journey diagrams',
    code: `journey
    title My working day
    section Go to work
        Make tea: 5: Me
        Go upstairs: 3: Me
        Do work: 1: Me, Cat
    section Go home
        Go downstairs: 5: Me
        Sit down: 5: Me`,
  },
  {
    name: 'Gantt Chart',
    description: 'Project timeline charts',
    code: `gantt
    title A Gantt Diagram
    dateFormat YYYY-MM-DD
    section Section A
        Task 1           :a1, 2024-01-01, 30d
        Task 2           :after a1, 20d
    section Section B
        Task 3           :2024-01-12, 12d
        Task 4           :24d`,
  },
  {
    name: 'Pie Chart',
    description: 'Pie charts with percentages',
    code: `pie showData
    title Key elements in Product X
    "Calcium" : 42.96
    "Potassium" : 50.05
    "Magnesium" : 10.01
    "Iron" :  5`,
  },
  {
    name: 'Git Graph',
    description: 'Git branching diagrams',
    code: `gitGraph
    commit id: "Initial"
    commit id: "Add feature A"
    branch develop
    checkout develop
    commit id: "Start dev"
    commit id: "Add tests"
    checkout main
    merge develop id: "Merge dev"
    commit id: "Release v1.0" tag: "v1.0"
    branch hotfix
    checkout hotfix
    commit id: "Fix bug"
    checkout main
    merge hotfix`,
  },
  {
    name: 'Mindmap',
    description: 'Hierarchical mindmap diagrams',
    code: `mindmap
  root((mindmap))
    Origins
      Long history
      ::icon(fa fa-book)
      Popularisation
        British popular psychology author Tony Buzan
    Research
      On effectiveness<br/>and features
      On Automatic creation
        Uses
            Creative techniques
            Strategic planning
            Argument mapping
    Tools
      Pen and paper
      Mermaid`,
  },
  {
    name: 'Timeline',
    description: 'Timeline diagrams',
    code: `timeline
    title History of Social Media Platform
    2002 : LinkedIn
    2004 : Facebook
         : Google
    2005 : YouTube
    2006 : Twitter
    2010 : Instagram
    2011 : Snapchat`,
  },
  {
    name: 'Quadrant Chart',
    description: 'Four-quadrant analysis charts',
    code: `quadrantChart
    title Reach and engagement of campaigns
    x-axis Low Reach --> High Reach
    y-axis Low Engagement --> High Engagement
    quadrant-1 We should expand
    quadrant-2 Need to promote
    quadrant-3 Re-evaluate
    quadrant-4 May be improved
    Campaign A: [0.3, 0.6]
    Campaign B: [0.45, 0.23]
    Campaign C: [0.57, 0.69]
    Campaign D: [0.78, 0.34]
    Campaign E: [0.40, 0.34]
    Campaign F: [0.35, 0.78]`,
  },
  {
    name: 'XY Chart',
    description: 'Bar and line charts',
    code: `xychart-beta
    title "Sales Revenue"
    x-axis [jan, feb, mar, apr, may, jun, jul, aug, sep, oct, nov, dec]
    y-axis "Revenue (in $)" 4000 --> 11000
    bar [5000, 6000, 7500, 8200, 9500, 10500, 11000, 10200, 9200, 8500, 7000, 6000]
    line [5000, 6000, 7500, 8200, 9500, 10500, 11000, 10200, 9200, 8500, 7000, 6000]`,
  },
  {
    name: 'Block Diagram',
    description: 'Block-based diagrams',
    code: `block-beta
    columns 3
    a["Block A"]:2 b["Block B"]
    c["Block C"] d["Block D"] e["Block E"]

    block:2
        f["Block F"]
        g["Block G"]
    end
    h["Block H"]

    a --> d
    b --> e`,
  },
  {
    name: 'Packet Diagram',
    description: 'Network packet structure diagrams',
    code: `packet-beta
    0-15: "Source Port"
    16-31: "Destination Port"
    32-63: "Sequence Number"
    64-95: "Acknowledgment Number"
    96-99: "Data Offset"
    100-105: "Reserved"
    106-111: "Flags"
    112-127: "Window Size"
    128-143: "Checksum"
    144-159: "Urgent Pointer"`,
  },
  {
    name: 'Kanban',
    description: 'Kanban board diagrams',
    code: `kanban
    todo[Todo]
        task1[Design mockups]
        task2[Write documentation]
        task3[Review PRs]
    inProgress[In Progress]
        task4[Implement feature X]
        task5[Fix bug #123]
    done[Done]
        task6[Deploy v1.0]
        task7[Update dependencies]`,
  },
  {
    name: 'Architecture',
    description: 'System architecture diagrams',
    code: `architecture-beta
    group api(cloud)[API]

    service db(database)[Database] in api
    service disk1(disk)[Storage] in api
    service disk2(disk)[Storage] in api
    service server(server)[Server] in api

    db:L -- R:server
    disk1:T -- B:server
    disk2:T -- B:db`,
  },
  {
    name: 'C4 Context',
    description: 'C4 Model context diagrams',
    code: `C4Context
    title System Context diagram for Internet Banking System

    Person(customerA, "Banking Customer A", "A customer of the bank")
    Person(customerB, "Banking Customer B")

    Enterprise_Boundary(b0, "BankBoundary") {
        System(SystemAA, "Internet Banking System", "Allows customers to view information")
        System_Ext(SystemC, "E-mail system", "Microsoft Exchange")
        System(SystemD, "Banking System")
    }

    Rel(customerA, SystemAA, "Uses")
    Rel(SystemAA, SystemC, "Sends e-mails")
    Rel(SystemAA, SystemD, "Gets data from")`,
  },
  {
    name: 'Requirement Diagram',
    description: 'Requirements and their relationships',
    code: `requirementDiagram

    requirement test_req {
        id: 1
        text: the test text.
        risk: high
        verifyMethod: test
    }

    functionalRequirement test_req2 {
        id: 1.1
        text: the second test text.
        risk: low
        verifyMethod: inspection
    }

    element test_entity {
        type: simulation
    }

    test_entity - satisfies -> test_req2
    test_req - traces -> test_req2`,
  },
  {
    name: 'Sankey Diagram',
    description: 'Flow quantity diagrams',
    code: `sankey-beta

Agricultural 'waste',Bio-conversion,124.729
Bio-conversion,Liquid,0.597
Bio-conversion,Losses,26.862
Bio-conversion,Solid,280.322
Bio-conversion,Gas,81.144`,
  },
  {
    name: 'Radar Chart',
    description: 'Spider/polar charts for multi-dimensional data',
    code: `radar-beta
    title "Product Comparison"
    axis Speed, Reliability, Comfort, Safety, Efficiency
    curve Product_A {78, 85, 65, 90, 70}
    curve Product_B {92, 70, 88, 75, 85}
    showLegend true
    max 100`,
  },
  {
    name: 'Treemap',
    description: 'Hierarchical data as nested rectangles',
    code: `treemap-beta
    "Company Revenue"
        "Product A"
            "Region 1": 100
            "Region 2": 80
            "Region 3": 60
        "Product B"
            "Region 1": 120
            "Region 2": 90
        "Product C"
            "Region 1": 70`,
  },
  {
    name: 'With Frontmatter',
    description: 'Diagram with YAML configuration',
    code: `---
config:
    theme: forest
    look: handDrawn
---
flowchart LR
    A[Start] --> B{Decision}
    B -->|Yes| C[Action 1]
    B -->|No| D[Action 2]
    C --> E[End]
    D --> E`,
  },
];
