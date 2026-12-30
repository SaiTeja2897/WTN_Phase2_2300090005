import { createRoot } from 'react-dom/client';
import App from './App';
import './busgo.css';

const admin = document.body.dataset.page === 'admin';
if (!admin) {
  const style = document.createElement('style');
  style.textContent = 'a[href*="#/admin"], [onclick*="/admin"] { display: none !important; }';
  document.head.appendChild(style);
}
createRoot(document.getElementById('root')).render(<App admin={admin} />);
