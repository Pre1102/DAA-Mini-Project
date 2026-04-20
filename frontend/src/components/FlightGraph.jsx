import React, { useMemo, useEffect } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MarkerType,
  useNodesState,
  useEdgesState
} from 'reactflow';
import 'reactflow/dist/style.css';

const FlightGraph = ({ data, result }) => {
  const { cities, flights } = data;

  // Transform cities to nodes
  const initialNodes = useMemo(() => cities.map((city, i) => ({
    id: city.id.toString(),
    data: { label: city.name },
    position: { x: (i % 3) * 200, y: Math.floor(i / 3) * 150 },
    style: { 
      background: 'rgba(30, 41, 59, 0.9)', 
      color: '#fff', 
      border: '1px solid rgba(255,255,255,0.1)',
      width: 120,
      fontSize: '12px',
      fontWeight: 'bold',
      borderRadius: '8px',
      textAlign: 'center',
      padding: '10px'
    },
  })), [cities]);

  // Transform flights to edges
  const initialEdges = useMemo(() => flights.map((f, i) => {
    const [u, v, cost] = f;
    const isResultPath = result?.path?.some((nodeId, idx) => 
      result.path[idx] === u && result.path[idx + 1] === v
    );

    return {
      id: `e-${u}-${v}-${i}`,
      source: u.toString(),
      target: v.toString(),
      label: `$${cost}`,
      animated: isResultPath,
      style: { 
        stroke: isResultPath ? '#22d3ee' : 'rgba(148, 163, 184, 0.3)', 
        strokeWidth: isResultPath ? 3 : 1 
      },
      labelStyle: { fill: '#94a3b8', fontSize: '10px', fontWeight: 'bold' },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: isResultPath ? '#22d3ee' : 'rgba(148, 163, 184, 0.3)',
      },
    };
  }), [flights, result]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update highlight when result changes
  useEffect(() => {
    setEdges(initialEdges);
    
    // Highlight active nodes
    setNodes(prevNodes => prevNodes.map(node => {
      const isActive = result?.path?.includes(parseInt(node.id));
      return {
        ...node,
        style: {
          ...node.style,
          border: isActive ? '2px solid #22d3ee' : '1px solid rgba(255,255,255,0.1)',
          boxShadow: isActive ? '0 0 15px rgba(34, 211, 238, 0.4)' : 'none'
        }
      };
    }));
  }, [result, initialEdges]);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
      >
        <Background color="#334155" gap={20} />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default FlightGraph;
