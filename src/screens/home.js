/**
 * YUJIRO — Écran d'accueil
 */

export function renderHome() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="screen">
      <div class="container">
        <div class="header">
          <span class="header__title">YUJIRO</span>
          <span class="badge">v0.1</span>
        </div>

        <h1 class="title-hero">
          DEVIENS LA<br>
          <span>CRÉATURE</span>
          LA PLUS FORTE.
        </h1>

        <div class="card">
          <div class="card__label">Aujourd'hui</div>
          <div class="card__title">Aucune séance prévue</div>
          <p>Commence par configurer ton profil.</p>
        </div>

        <button class="btn btn--primary" id="btn-start">
          Commencer l'entraînement
        </button>

        <div class="mt-lg"></div>

        <div class="grid grid--2">
          <div class="card card--dark">
            <div class="card__label">Difficulté</div>
            <div class="card__title text-accent">MOYEN</div>
          </div>
          <div class="card card--dark">
            <div class="card__label">Eau</div>
            <div class="card__title text-gold">0.0 L</div>
          </div>
        </div>

        <div class="mt-lg"></div>

        <button class="btn btn--ghost" id="btn-settings">
          ⚙️ Réglages
        </button>
      </div>
    </div>

    <nav class="bottom-nav">
      <button class="bottom-nav__item is-active">🏠<span>Accueil</span></button>
      <button class="bottom-nav__item">💪<span>Jour</span></button>
      <button class="bottom-nav__item">📈<span>Progrès</span></button>
      <button class="bottom-nav__item">👤<span>Profil</span></button>
    </nav>
  `;

  document.getElementById('btn-start').addEventListener('click', () => {
    alert('🚧 Feature en construction !');
  });

  document.getElementById('btn-settings').addEventListener('click', () => {
    alert('🚧 Réglages à venir !');
  });
}
