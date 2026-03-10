import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import Greeting from './Greeting';

function App() {
  return (
    <div>
      <Greeting name="Sara" />
      <Greeting name="Leo" />
      <Greeting name="Ravi" />
    </div>
  );
}
const root = createRoot(document.getElementById('root'));
root.render(
  <StrictMode>
    <App />
  </StrictMode>,
)
