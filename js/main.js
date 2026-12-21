/* Entry point (the only script index.html loads). Each module imports what it uses, so this list
   only decides which features are included; content goes first so CJ is filled before any page renders. */
import 'katex/dist/katex.min.css';
import '../css/tokens.css';
import '../css/style.css';
import '../css/lab.css';
import '../css/history.css';
import '../css/formulas.css';
import '../css/glossary.css';
import '../css/progress-page.css';
import '../css/film.css';

import './content/index.js';
import { Icon } from './icons.js';
import './viz-calc1.js';
import './viz-calc2.js';
import './viz-calc3.js';
import './landing.js';
import './app.js';
import './pages/lab.js';
import './pages/history.js';
import './pages/formulas.js';
import './portraits.js';
import './terms.js';
import './pages/glossary.js';
import './pages/progress-page.js';
import './film.js';

document.querySelector('.nav-burger').innerHTML = Icon('menu', { size: 22 });
