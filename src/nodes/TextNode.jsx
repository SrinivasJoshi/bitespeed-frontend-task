// nodes/TextNode.jsx
import { Handle, Position, useReactFlow } from '@xyflow/react';

export function TextNode({ id, data, isConnectable, selected }) {
  const displayValue = data?.value || 'Empty';
  const { getEdges } = useReactFlow();
  const outgoingCount = (getEdges() || []).filter(e => e.source === id).length;  

  return (
    <div style={{ 
      padding: '8px', 
      border: selected ? '2px solid #0ea5a4' : '1px solid #0ea5a4', 
      borderRadius: '6px', 
      background: selected ? '#f0fdfa' : 'white',
      minWidth: '140px',
      fontSize: '12px',
      boxShadow: selected ? '0 0 0 2px rgba(14, 165, 164, 0.2)' : '0 1px 4px rgba(0,0,0,0.1)',
      transition: 'all 0.2s ease'
    }}>
      <Handle
        type="target"
        position={Position.Left}
        style={{ 
          background: '#0ea5a4',
          width: 8,
          height: 8,
          border: '2px solid white'
        }}
      />
      
      <div style={{ textAlign: 'center' }}>
        <div style={{ 
          fontSize: '10px', 
          fontWeight: 'bold',
          color: '#374151',
          marginBottom: '4px'
        }}>
          Text
        </div>
        <div style={{
          padding: '4px 6px',
          background: '#f9fafb',
          border: '1px solid #e5e7eb',
          borderRadius: '3px',
          fontSize: '12px',
          color: '#1f2937',
          minHeight: '16px',
          wordBreak: 'break-word'
        }}>
          {displayValue}
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        isConnectableStart={outgoingCount < 1}
        style={{ 
          background: '#0ea5a4',
          width: 8,
          height: 8,
          border: '2px solid white'
        }}
      />
    </div>
  );
}