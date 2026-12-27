import { createRoot } from 'react-dom/client'
import '@fontsource-variable/anybody/wdth.css'
import '@fontsource-variable/hanken-grotesk'
import App from './App.tsx'
import './index.css'
import './portfolio.css'

createRoot(document.getElementById("root")!).render(<App />);
