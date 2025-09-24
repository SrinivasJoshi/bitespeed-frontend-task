// components/RightSidebar.jsx
import React from 'react';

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

      {/* Divider */}
      <hr style={{ 
        border: 'none', 
        borderTop: '1px solid #e6e9ee', 
        margin: '16px 0' 
      }} />

      {/* Node Properties Section */}
      <div>
        <h3 style={{ margin: 0, fontSize: 16, marginBottom: 12 }}>Properties</h3>
        
        {selectedNode ? (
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
              <label style={{
                display: 'block',
                fontSize: 12,
                fontWeight: 'bold',
                marginBottom: 6,
                color: '#374151'
              }}>
                {selectedNode.type === 'textNode' ? 'Text Value:' : 'Number Value:'}
              </label>
              
              {selectedNode.type === 'textNode' ? (
                <input
                  type="text"
                  value={selectedNode.data?.value || ''}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="Enter text..."
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              ) : (
                <input
                  type="number"
                  value={selectedNode.data?.value || 0}
                  onChange={(e) => handleInputChange(parseFloat(e.target.value) || 0)}
                  placeholder="Enter number..."
                  step="0.01"
                  style={{
                    width: '100%',
                    padding: '8px',
                    border: '1px solid #d1d5db',
                    borderRadius: '4px',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              )}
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