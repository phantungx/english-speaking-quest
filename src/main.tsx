import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
createRoot(document.getElementById('root')!).render(<App />);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
// Công cụ kiểm thử cho người phát triển (gọi từ Console)
import { scoreItem, addLexicon } from './scoring';
import { decodeFile } from './audio';
(window as any).esqDebug = { scoreItem, decodeFile, addLexicon };
