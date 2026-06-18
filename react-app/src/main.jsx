
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { HookFormDemo } from './component/control-Demo/HookFormDemo.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HookFormDemo/>
  </StrictMode>
);
