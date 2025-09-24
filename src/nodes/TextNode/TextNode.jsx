import { Handle, Position, useNodeConnections} from '@xyflow/react';

export function TextNode({ id, data, selected }) {
  const displayValue = data?.value || 'Empty';
  const connections = useNodeConnections({
    handleType: 'source',
  });
  const outgoingCount = (connections).filter(e => e.source === id).length;  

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