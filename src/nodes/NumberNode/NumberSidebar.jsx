import React from 'react';

export function NumberSidebar({ node, handleInputChange }) {
  return (
    <div>
      <label style={{
        display: 'block',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 6,
        color: '#374151'
      }}>
        Number Value:
      </label>
      <input
        type="number"
        value={node.data?.value || 0}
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
    </div>
  );
}