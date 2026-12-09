# Diagram syntax

Create native SVG diagrams from text or typed data. The [Diagram component](/docs/components/diagram) uses automatic layout and supports zoom, pan, fullscreen and PNG export.

## Quick start

```bash
npx softsurface-ui add diagram
```

```tsx
<Diagram source={"flowchart LR\nA[Start] --> B[Finish]"} />
```

Provide either `source` or `data`, not both. Open the [Diagram playground](/playground/diagram) to edit a complete example.

## Choose a notation

| Family | Header | Use for |
| --- | --- | --- |
| Flowchart | flowchart | Steps and decisions |
| Sequence | sequenceDiagram | Interactions between participants |
| Class | classDiagram | Classes and relationships |
| State | stateDiagram | State transitions |
| Activity | activityDiagram | Workflows and swimlanes |
| Use case | usecase | Actors and system behavior |
| Deployment | deploymentDiagram | Infrastructure and services |
| Entity relationship | erDiagram | Data models and cardinality |
| Data flow | dataFlowDiagram | Data movement and storage |
| Mind map | mindmap | Hierarchical ideas |

The [complete grammar reference](/docs/reference/diagrams.md) contains supported declarations, relationships, examples and styling for every family. SoftSurfaceUI does not implement all Mermaid syntax.

## Flowcharts

```diagram
flowchart LR
  Start([Start]) --> Check{Approved?}
  Check -->|Yes| Done[Complete]
  Check -->|No| Review[Review]
```

Use labels on meaningful connections and choose LR for horizontal or TB for vertical flow.

## Data flow diagrams

```diagram
dataFlowDiagram LR
  level 1
  external Customer "Customer"
  process P1 "1.0" "Receive order"
  process P2 "2.0" "Fulfill order"
  store D1 "Orders"
  Customer --> P1 : Order details
  P1 --> P2 : Validated order
  P1 --> D1 : Order record
  D1 --> P2 : Pending orders
  P2 --> D1 : Updated order
```

Level 0 is a context diagram with one process and no internal stores. Level 1 shows major processes and stores; Level 2 decomposes a process. Each level is authored separately. Arrows describe data movement, not execution order.

## Layout and styling

Use the direction supported by the chosen family. Native styling accepts bounded literal colors and documented style directives. Check the full grammar before adding custom shapes or relationship syntax.

For numerical data, use the [chart components](/docs/charts) instead.
