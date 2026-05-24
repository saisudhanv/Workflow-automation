
import { useState, useRef, useCallback } from 'react';
import ReactFlow, { ReactFlowProvider, Controls, Background, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { PromptNode } from './nodes/promptNode';
import { ParserNode } from './nodes/parserNode';
import { RouterNode } from './nodes/routerNode';
import { MemoryNode } from './nodes/memoryNode';
import { ChecklistNode } from './nodes/checklistNode';

// import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  prompt: PromptNode,
  parser: ParserNode,
  router: RouterNode,
  memory: MemoryNode,
  checklist: ChecklistNode,
};

export const PipelineUI = ({
  nodes,
  edges,
  getNodeID,
  addNode,
  onNodesChange,
  onEdgesChange,
  onConnect,
  onSelectionChange,
}) => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);

    const getInitNodeData = (nodeID, type) => {
      let nodeData = { id: nodeID, nodeType: `${type}` };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const nodeID = getNodeID(type);
            const newNode = {
              id: nodeID,
              type,
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            addNode(newNode);
          }
        },
        [reactFlowInstance]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    return (
        <div className="canvas-shell" ref={reactFlowWrapper}>
            <div className="canvas-shell__header">
              <div>
                <div className="panel-kicker">Workspace</div>
                <h2 className="panel-title">Compose and connect nodes</h2>
              </div>
              <p className="panel-copy">Drop nodes onto the board and wire outputs into downstream stages.</p>
            </div>
        <div className="canvas-shell__surface">
          <ReactFlowProvider>
            <ReactFlow
              className="pipeline-flow"
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              onSelectionChange={onSelectionChange}
              onDrop={onDrop}
              onDragOver={onDragOver}
              onInit={setReactFlowInstance}
              nodeTypes={nodeTypes}
              proOptions={proOptions}
              snapGrid={[gridSize, gridSize]}
              connectionLineType='smoothstep'
              fitView
            >
              <Background color="rgba(148, 163, 184, 0.35)" gap={gridSize} variant="dots" />
              <Controls className="pipeline-controls" />
              <MiniMap className="pipeline-minimap" pannable zoomable />
            </ReactFlow>
          </ReactFlowProvider>
        </div>
            </div>
    )
}