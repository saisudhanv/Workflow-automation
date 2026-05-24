import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import { addEdge, applyEdgeChanges, applyNodeChanges, MarkerType } from 'reactflow';
import { PipelineToolbar } from './toolbar.jsx';
import { PipelineUI } from './ui.jsx';
import { SubmitButton } from './submit.jsx';

function App() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [selectedNodeIds, setSelectedNodeIds] = useState([]);
  const [selectedEdgeIds, setSelectedEdgeIds] = useState([]);
  const nodeIDsRef = useRef({});

  const getNodeID = useCallback((type) => {
    const newIDs = { ...nodeIDsRef.current };

    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }

    newIDs[type] += 1;
    nodeIDsRef.current = newIDs;
    return `${type}-${newIDs[type]}`;
  }, []);

  const addNode = useCallback((node) => {
    setNodes((currentNodes) => [...currentNodes, node]);
  }, []);

  const onNodesChange = useCallback((changes) => {
    setNodes((currentNodes) => applyNodeChanges(changes, currentNodes));
  }, []);

  const onEdgesChange = useCallback((changes) => {
    setEdges((currentEdges) => applyEdgeChanges(changes, currentEdges));
  }, []);

  const onConnect = useCallback((connection) => {
    setEdges((currentEdges) =>
      addEdge(
        {
          ...connection,
          type: 'smoothstep',
          animated: true,
          markerEnd: { type: MarkerType.Arrow, height: '20px', width: '20px' },
        },
        currentEdges,
      ),
    );
  }, []);

  const onSelectionChange = useCallback(({ nodes: selectedNodes, edges: selectedEdges }) => {
    setSelectedNodeIds(selectedNodes.map((node) => node.id));
    setSelectedEdgeIds(selectedEdges.map((edge) => edge.id));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const isTypingTarget =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable;

      if (isTypingTarget) {
        return;
      }

      if (event.key !== 'Delete' && event.key !== 'Backspace') {
        return;
      }

      if (selectedNodeIds.length === 0 && selectedEdgeIds.length === 0) {
        return;
      }

      setNodes((currentNodes) => currentNodes.filter((node) => !selectedNodeIds.includes(node.id)));
      setEdges((currentEdges) =>
        currentEdges.filter(
          (edge) =>
            !selectedEdgeIds.includes(edge.id) &&
            !selectedNodeIds.includes(edge.source) &&
            !selectedNodeIds.includes(edge.target),
        ),
      );
      setSelectedNodeIds([]);
      setSelectedEdgeIds([]);
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEdgeIds, selectedNodeIds]);

  return (
    <div className="app-shell">
      <div className="app-shell__orb app-shell__orb--one" />
      <div className="app-shell__orb app-shell__orb--two" />
      <main className="app-layout">
        <header className="app-hero">
          <p className="app-hero__eyebrow">VectorShift Assignment</p>
          <h1 className="app-hero__title">Build expressive pipelines from reusable node parts.</h1>
          <p className="app-hero__subtitle">
            Drag nodes into the canvas, connect them, and use the shared node abstraction to keep new node designs fast and consistent.
          </p>
        </header>

        <section className="panel panel--toolbar">
          <PipelineToolbar />
        </section>

        <section className="panel panel--canvas">
          <PipelineUI
            nodes={nodes}
            edges={edges}
            getNodeID={getNodeID}
            addNode={addNode}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onSelectionChange={onSelectionChange}
          />
        </section>

        <section>
          <SubmitButton nodes={nodes} edges={edges} />
        </section>
      </main>
    </div>
  );
}

export default App;