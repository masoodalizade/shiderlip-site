import {createRoot,hydrateRoot} from 'react-dom/client';
import {App} from './site-app';
import '../app/globals.css';
import './admin.css';
import './dashboard.css';
const root=document.getElementById('app')!;
if(root.childElementCount&&!root.querySelector('.dash-nav a:not([href="/podcast"])'))hydrateRoot(root,<App/>);else createRoot(root).render(<App/>);
