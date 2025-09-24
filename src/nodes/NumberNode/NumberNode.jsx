import { Handle, Position, useNodeConnections } from '@xyflow/react';

export function NumberNode({ id, data, selected }) {
  const displayValue = data?.value !== undefined ? data.value : 0;
  const connections = useNodeConnections({
    handleType: 'source',
  });
  const outgoingCount = (connections).filter(e => e.source === id).length;  

  return (
    <div style={{ 
      padding: '8px', 
      border: selected ? '2px solid #3b82f6' : '1px solid #3b82f6', 
      borderRadius: '6px', 
      background: selected ? '#eff6ff' : 'white',
      minWidth: '140px',
      fontSize: '12px',
      boxShadow: selected ? '0 0 0 2px rgba(59, 130, 246, 0.1)' : '0 1px 4px rgba(0,0,0,0.1)',
      transition: 'all 0.2s ease'
    }}>
      <Handle
        id={`target-${id}`}
        type="target"
        position={Position.Left}
        isConnectableStart={false}
        style={{ 
          background: '#fafafa',
          width: 8,
          height: 8,
          border: '1px solid #171717'
        }}
      />
      
      <div style={{ textAlign: 'center' }}>
        <div style={{ 
          fontSize: '10px', 
          fontWeight: 'bold',
          color: '#374151',
          marginBottom: '4px'
        }}>
          Number
        </div>
        <div style={{
          padding: '4px 6px',
          background: '#f9fafb',
          border: '1px solid #e5e7eb',
          borderRadius: '3px',
          fontSize: '12px',
          color: '#1f2937',
          minHeight: '16px',
          fontFamily: 'monospace'
        }}>
          {displayValue}
        </div>
      </div>

      <Handle
        id={`source-${id}`}
        type="source"
        position={Position.Right}
        isConnectable={outgoingCount<1}
        style={{ 
          background: '#171717',
          width: 8,
          height: 8,
          border: '1px solid white'
        }}
      />
    </div>
  );
}