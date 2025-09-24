import React from 'react';
import { nodeSidebars } from '../nodes';

export default function RightSidebar({ onDragStart, selectedNode, updateNodeData, nodes, edges }) {
  const handleInputChange = (value) => {
    if (selectedNode) {
      updateNodeData(selectedNode.id, { value });
    }
  };

  const handleSave = () => {
    const nodesWithoutIncoming = nodes.filter(
      (node) => !edges.some((edge) => edge.target === node.id)
    );

    if (nodesWithoutIncoming.length > 1) {
      alert("More than one node has empty target handles!");
    } else {
      alert("✅ All good. Data saved successfully!");
    }
  };

  const SpecificNodeSidebar = selectedNode ? nodeSidebars[selectedNode.type] : null;

  return (
    <aside
      style={{
        width: '15vw',
        minWidth: 250,
        height: '100vh',
        padding: 16,
        boxSizing: 'border-box',
        background: '#f6f8fb',
        borderLeft: '1px solid #e6e9ee',
        color: '#0f1724',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      <button
        onClick={handleSave}
        style={{
          padding: '10px 12px',
          borderRadius: 8,
          border: 'none',
          background: '#10b981',
          color: '#fff',
          fontSize: 14,
          cursor: 'pointer',
          marginBottom: 12
        }}
      >
        Save
      </button>

      <h3 style={{ margin: 0, fontSize: 16 }}>Node Library</h3>

      <div style={{ marginTop: 12 }}>
        <button
          onDragStart={(event) => onDragStart(event, 'textNode')}
          draggable
          style={{
            display: 'block',
            width: '100%',
            padding: '10px 12px',
            borderRadius: 8,
            border: 'none',
            background: '#0ea5a4',
            color: '#fff',
            cursor: 'grab',
            fontSize: 14,
            transition: 'all 0.2s ease',
          }}
          onMouseDown={(e) => e.currentTarget.style.cursor = 'grabbing'}
          onMouseUp={(e) => e.currentTarget.style.cursor = 'grab'}
        >
          Text Node
        </button>
      </div>

      <div style={{ marginTop: 8 }}>
        <button
          onDragStart={(event) => onDragStart(event, 'numberNode')}
          draggable
          style={{
            display: 'block',
            width: '100%',
            padding: '10px 12px',
            borderRadius: 8,
            border: 'none',
            background: '#3b82f6',
            color: '#fff',
            cursor: 'grab',
            fontSize: 14,
            transition: 'all 0.2s ease',
          }}
          onMouseDown={(e) => e.currentTarget.style.cursor = 'grabbing'}
          onMouseUp={(e) => e.currentTarget.style.cursor = 'grab'}
        >
          Number Node
        </button>
      </div>

      <hr style={{
        border: 'none',
        borderTop: '1px solid #e6e9ee',
        margin: '16px 0'
      }} />

      <div>
        <h3 style={{ margin: 0, fontSize: 16, marginBottom: 12 }}>Properties</h3>

        {selectedNode && SpecificNodeSidebar ? (
          <div style={{
            padding: 12,
            background: 'white',
            borderRadius: 8,
            border: '1px solid #e6e9ee'
          }}>
            <div style={{ marginBottom: 8 }}>
              <strong style={{ fontSize: 12, color: '#6b7280' }}>Selected Node:</strong>
              <div style={{ fontSize: 14, marginTop: 4 }}>
                {selectedNode.type === 'textNode' ? '📝 Text Node' : '🔢 Number Node'}
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <SpecificNodeSidebar node={selectedNode} handleInputChange={handleInputChange} />
            </div>

            <div style={{ marginTop: 8, fontSize: 11, color: '#6b7280' }}>
              Node ID: {selectedNode.id}
            </div>
          </div>
        ) : (
          <div style={{
            padding: 16,
            background: '#f9fafb',
            borderRadius: 8,
            border: '1px dashed #d1d5db',
            textAlign: 'center',
            color: '#6b7280',
            fontSize: 13
          }}>
            Select a node to edit its properties
          </div>
        )}
      </div>
    </aside>
  );
}