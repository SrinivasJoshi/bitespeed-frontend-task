import React from 'react';

export function TextSidebar({ node, handleInputChange }) {
  return (
    <div>
      <label style={{
        display: 'block',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 6,
        color: '#374151'
      }}>
        Text Value:
      </label>
      <input
        type="text"
        value={node.data?.value || ''}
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
    </div>
  );
}