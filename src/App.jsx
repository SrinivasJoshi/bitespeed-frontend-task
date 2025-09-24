import { ReactFlowProvider } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import DnDFlow from './components/DnDFlow';

export default function App() {
  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <ReactFlowProvider>
        <DnDFlow />
      </ReactFlowProvider>
    </div>
  );
}