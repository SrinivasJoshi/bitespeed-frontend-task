import { useState, useCallback, useRef } from 'react';
import { ReactFlow, applyNodeChanges, applyEdgeChanges, addEdge, useReactFlow } from '@xyflow/react';
import RightSidebar from './RightSidebar';
import { nodeTypes } from '../nodes';

let id = 0;
const getId = () => `node_${id++}`;

export default function DnDFlow() {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const { screenToFlowPosition,getEdges } = useReactFlow();

  const onNodesChange = useCallback((changes) => {
    setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot));
  }, []);
  
  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback((event) => {
    setSelectedNode(null);
  }, []);
  
  const onEdgesChange = useCallback(
    (changes) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    [],
  );
  
  // Update node data when input changes
  const updateNodeData = useCallback((nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId
          ? { ...node, data: { ...node.data, ...newData } }
          : node
      )
    );
    
    // Also update the selected node state
    setSelectedNode(prev => prev ? { ...prev, data: { ...prev.data, ...newData } } : null);
  }, []);

  const isValidConnection = useCallback((connection) => {
    const edges = getEdges ? getEdges() : []; // defensive
    const existing = edges.some(
      (e) => e.source === connection.source && e.sourceHandle === connection.sourceHandle
    );
    return !existing;
  }, [getEdges]);

  // const isValidConnection = useCallback((connection) => {
  //   // Check if source handle already has a connection
  //   const existingSourceEdge = edges.find(edge => 
  //     edge.source === connection.source && edge.sourceHandle === connection.sourceHandle
  //   );
    
  //   // Source can only have one outgoing connection
  //   // Target can have multiple incoming connections
  //   return !existingSourceEdge;
  // }, [edges]);

  const onConnect = useCallback(
    (params) => {
      // Check if source handle already has a connection (source can only have one outgoing edge)
      const existingSourceEdge = edges.find(edge => 
        edge.source === params.source && edge.sourceHandle === params.sourceHandle
      );
      
      if (existingSourceEdge) {
        console.log('Source handle already has a connection. Replacing existing edge.');
        // Remove the existing edge and add the new one
        setEdges((edgesSnapshot) => {
          const filteredEdges = edgesSnapshot.filter(edge => edge.id !== existingSourceEdge.id);
          return addEdge(params, filteredEdges);
        });
      } else {
        // Target can have multiple connections, so just add the new edge
        setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot));
      }
    },
    [edges],
  );

  // Handle drag start from sidebar
  const onDragStart = useCallback((event, nodeType) => {
    // setDraggedNodeType(nodeType);
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  }, []);

  // Handle drag over canvas
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  // Handle drop on canvas
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');

      // Check if the dropped element is a valid node type
      if (typeof type === 'undefined' || !type) {
        return;
      }

      // Convert screen coordinates to flow coordinates
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: getId(),
        type,
        position,
        data: { 
          label: `${type} ${nodes.length + 1}`,
          value: type === 'numberNode' ? 0 : ''
        },
      };

      setNodes((nds) => nds.concat(newNode));
      // setDraggedNodeType(null);
    },
    [screenToFlowPosition, nodes.length],
  );

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw' }}>
      <div style={{ width: '85vw', height: '100vh' }} ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          nodeTypes={nodeTypes}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          fitView
          style={{ background: '#f8fafc' }}
        />
      </div>
      
      <RightSidebar 
        onDragStart={onDragStart} 
        selectedNode={selectedNode}
        updateNodeData={updateNodeData}
        nodes={nodes}
        edges={edges}
      />
    </div>
  );
}