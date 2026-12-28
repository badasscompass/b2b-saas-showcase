import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

const root = document.getElementById("root")!;
const app = (
  <BrowserRouter basename="/">
    <App />
  </BrowserRouter>
);

// Built pages arrive with their content in place (scripts/prerender.mjs); in development the root is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
