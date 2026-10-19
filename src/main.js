/**
 * YUJIRO — Point d'entrée de l'application
 */

import './style/main.css';
import { register, initRouter } from './core/router.js';
import { renderHome } from './screens/home.js';

// Enregistrement des routes
register('home', renderHome);

// Démarrage
initRouter('home');

console.log('%c YUJIRO ', 'background:#ff2d2d;color:#fff;font-size:20px;font-weight:bold;padding:4px 12px;');
console.log('%c "Deviens la créature la plus forte."', 'color:#ffd700;font-style:italic;');
