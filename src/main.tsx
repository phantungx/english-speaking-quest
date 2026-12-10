import { createRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
createRoot(document.getElementById('root')!).render(<App />);
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').then(() => {
    // Lần đầu: tải lại một lần để header cách ly có hiệu lực (chấm nhanh hơn nhờ đa luồng)
    if (!self.crossOriginIsolated && navigator.serviceWorker.controller && !sessionStorage.getItem('esq-coi')) { sessionStorage.setItem('esq-coi', '1'); location.reload(); }
  }).catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!self.crossOriginIsolated && !sessionStorage.getItem('esq-coi')) { sessionStorage.setItem('esq-coi', '1'); location.reload(); } });
}
// Công cụ kiểm thử cho người phát triển (gọi từ Console)
import { scoreItem, addLexicon } from './scoring';
import { decodeFile } from './audio';
(window as any).esqDebug = { scoreItem, decodeFile, addLexicon };
