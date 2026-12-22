// Usa o mesmo tema guardado na página do jogo.
const themeToggle = document.querySelector('#theme-toggle');
document.body.dataset.theme = localStorage.getItem('rpsTheme') === 'dark' ? 'dark' : 'light';

function updateThemeToggle() {
  const isDarkTheme = document.body.dataset.theme === 'dark';
  themeToggle.textContent = isDarkTheme ? '☀️ Light theme' : '🌙 Dark theme';
  themeToggle.setAttribute('aria-pressed', String(isDarkTheme));
}

themeToggle.addEventListener('click', function () {
  const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  document.body.dataset.theme = nextTheme;
  localStorage.setItem('rpsTheme', nextTheme);
  updateThemeToggle();
});

updateThemeToggle();

// Lê o histórico guardado, começando pela jogada mais recente.
const moveEmojis = { rock: '🪨', paper: '📄', scissors: '✂️' };
const outcomeClasses = {
  'You win.': 'outcome-win',
  'You lose.': 'outcome-lose',
  'Tie.': 'outcome-tie'
};
const history = JSON.parse(localStorage.getItem('rpsHistory') || '[]').slice(0, 10);
const historyList = document.querySelector('#history-list');

if (history.length === 0) {
  document.querySelector('#history-empty').hidden = false;
} else {
  history.forEach(function (game) {
    const item = document.createElement('li');
    item.className = 'history-entry';

    const details = document.createElement('div');
    const matchup = document.createElement('p');
    matchup.className = 'history-matchup';
    matchup.textContent =
      `You: ${moveEmojis[game.playerMove]} vs ${moveEmojis[game.computerMove]}: Computer`;
    details.appendChild(matchup);

    const playedAt = document.createElement('time');
    playedAt.className = 'history-date';
    playedAt.dateTime = game.playedAt;
    playedAt.textContent = new Date(game.playedAt).toLocaleString();
    details.appendChild(playedAt);

    const outcome = document.createElement('strong');
    outcome.className = `result-outcome ${outcomeClasses[game.result] || 'outcome-tie'}`;
    outcome.textContent = game.result;

    item.append(details, outcome);
    historyList.appendChild(item);
  });
}
