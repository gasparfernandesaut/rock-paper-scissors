// Carrega o tema guardado; usa o claro na primeira visita.
const savedTheme = localStorage.getItem('rpsTheme');
document.body.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light';

// Atualiza o texto do botão para indicar o tema para o qual se pode mudar.
function updateThemeToggle() {
  const isDarkTheme = document.body.dataset.theme === 'dark';
  const themeToggle = document.querySelector('#theme-toggle');
  themeToggle.textContent = isDarkTheme ? '☀️ Light theme' : '🌙 Dark theme';
  themeToggle.setAttribute('aria-pressed', String(isDarkTheme));
}

// Alterna e guarda a preferência de tema.
document.querySelector('#theme-toggle').addEventListener('click', function () {
  const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  document.body.dataset.theme = nextTheme;
  localStorage.setItem('rpsTheme', nextTheme);
  updateThemeToggle();
});

updateThemeToggle();

// Guarda os totais das vitórias, empates e derrotas.
const score = { wins: 0, ties: 0, losses: 0, currentStreak: 0, bestStreak: 0 };
let autoPlayIntervalId = null;
const autoPlaySpeedSlider = document.querySelector('#auto-play-speed');
const savedAutoPlaySpeed = Number(localStorage.getItem('rpsAutoPlaySpeed'));

// Restaura a velocidade guardada se estiver dentro dos valores permitidos.
if (
  Number.isInteger(savedAutoPlaySpeed) &&
  savedAutoPlaySpeed >= 100 &&
  savedAutoPlaySpeed <= 3000 &&
  savedAutoPlaySpeed % 100 === 0
) {
  autoPlaySpeedSlider.value = String(savedAutoPlaySpeed);
}

// Associa cada jogada interna ao emoji que será mostrado na página.
const moveEmojis = { rock: '🪨', paper: '📄', scissors: '✂️' };

// Lê do armazenamento do navegador o placar salvo numa visita anterior.
const savedScore = localStorage.getItem('rpsScore');

// Recupera os valores guardados para que o placar sobreviva ao refresh.
if (savedScore !== null) {
  const previousScore = JSON.parse(savedScore);
  score.wins = previousScore.wins;
  score.ties = previousScore.ties;
  score.losses = previousScore.losses;
  score.currentStreak = Number.isInteger(previousScore.currentStreak)
    ? previousScore.currentStreak
    : 0;
  score.bestStreak = Math.max(
    score.currentStreak,
    Number.isInteger(previousScore.bestStreak) ? previousScore.bestStreak : 0
  );
}

// Recupera também o texto da última jogada, se existir.
const savedResult = localStorage.getItem('rpsResult');
if (savedResult !== null) {
  // Converte resultados guardados anteriormente para o formato atual com emojis.
  const formattedResult = savedResult
    .replace(/^You picked /, '')
    .replace(/\. The computer picked /, ' vs ')
    .replace(/\. (You win\.|You lose\.|Tie\.)$/, ' — $1')
    .replace(/rock/g, moveEmojis.rock)
    .replace(/paper/g, moveEmojis.paper)
    .replace(/scissors/g, moveEmojis.scissors)
    .replace(/^You: (.+?) vs Computer: (.+?) — /, 'You: $1 vs $2: Computer — ')
    .replace(/^(?!You: )(.+?) vs (.+?) — /, 'You: $1 vs $2: Computer — ');
  displayResult(formattedResult);
  localStorage.setItem('rpsResult', formattedResult);
}

// Mostra o confronto numa linha e o resultado em negrito na linha seguinte.
function displayResult(resultMessage) {
  const separatorIndex = resultMessage.lastIndexOf(' — ');
  const resultElement = document.querySelector('#result');

  if (separatorIndex === -1) {
    resultElement.textContent = resultMessage;
    return;
  }

  const matchup = resultMessage.slice(0, separatorIndex);
  const outcome = document.createElement('strong');
  const outcomeText = resultMessage.slice(separatorIndex + 3);
  const outcomeClasses = {
    'You win.': 'outcome-win',
    'You lose.': 'outcome-lose',
    'Tie.': 'outcome-tie'
  };
  outcome.className = `result-outcome ${outcomeClasses[outcomeText] || 'outcome-tie'}`;
  outcome.textContent = outcomeText;
  resultElement.replaceChildren(
    document.createTextNode(matchup),
    document.createElement('br'),
    outcome
  );
}

function playGame(playerMove) {
  const randomNumber = Math.random();
  let computerMove = '';

  if (randomNumber >= 0 && randomNumber < 1 / 3) {
    computerMove = 'rock';
  } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
    computerMove = 'paper';
  } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
    computerMove = 'scissors';
  }

  let result = '';

  if (playerMove === computerMove) {
    result = 'Tie.';
  } else if (
    (playerMove === 'rock' && computerMove === 'scissors') ||
    (playerMove === 'paper' && computerMove === 'rock') ||
    (playerMove === 'scissors' && computerMove === 'paper')
  ) {
    result = 'You win.';
  } else {
    result = 'You lose.';
  }

  // Aumenta o contador correspondente ao resultado desta jogada.
  if (result === 'You win.') {
    score.wins++;
    score.currentStreak++;
    score.bestStreak = Math.max(score.bestStreak, score.currentStreak);
  } else if (result === 'Tie.') {
    score.ties++;
    score.currentStreak = 0;
  } else {
    score.losses++;
    score.currentStreak = 0;
  }

  // Cria o texto da jogada e mostra-o na página.
  const resultMessage =
    `You: ${moveEmojis[playerMove]} vs ${moveEmojis[computerMove]}: Computer — ${result}`;
  displayResult(resultMessage);
  saveGameToHistory(playerMove, computerMove, result);

  // Guarda o texto da última jogada para restaurá-lo após um refresh.
  localStorage.setItem('rpsResult', resultMessage);

  // Atualiza e guarda o placar atual.
  updateScore();
}

// Guarda as 10 jogadas mais recentes, colocando a mais nova primeiro.
function saveGameToHistory(playerMove, computerMove, result) {
  const history = JSON.parse(localStorage.getItem('rpsHistory') || '[]');
  history.unshift({
    playerMove: playerMove,
    computerMove: computerMove,
    result: result,
    playedAt: new Date().toISOString()
  });
  localStorage.setItem('rpsHistory', JSON.stringify(history.slice(0, 10)));
}

// Mostra o placar e guarda os contadores no armazenamento do navegador.
function updateScore() {
  document.querySelector('#score').textContent =
    `Wins: ${score.wins}, Ties: ${score.ties}, Losses: ${score.losses}`;
  document.querySelector('#win-streak').textContent =
    `Current win streak: ${score.currentStreak}`;
  document.querySelector('#best-win-streak').textContent =
    `Best win streak: ${score.bestStreak}`;
  localStorage.setItem('rpsScore', JSON.stringify(score));
}

// Reinicia os contadores e guarda também os zeros no armazenamento.
function resetScore() {
  stopAutoPlay();
  score.wins = 0;
  score.ties = 0;
  score.losses = 0;
  score.currentStreak = 0;
  updateScore();
}

// Começa ou interrompe as jogadas automáticas.
function toggleAutoPlay() {
  if (autoPlayIntervalId !== null) {
    stopAutoPlay();
    return;
  }

  updateAutoPlayStatus(true);
  scheduleAutoPlay();
}

// Agenda as jogadas usando a velocidade selecionada.
function scheduleAutoPlay() {
  if (autoPlayIntervalId !== null) {
    window.clearInterval(autoPlayIntervalId);
  }

  const intervalMilliseconds = Number(document.querySelector('#auto-play-speed').value);
  autoPlayIntervalId = window.setInterval(function () {
    const moves = Object.keys(moveEmojis);
    const randomMove = moves[Math.floor(Math.random() * moves.length)];
    playGame(randomMove);
  }, intervalMilliseconds);
}

// Mostra o intervalo atual em segundos e fornece o valor acessível do slider.
function updateAutoPlaySpeedDisplay() {
  const seconds = (Number(autoPlaySpeedSlider.value) / 1000).toFixed(1);
  document.querySelector('#auto-play-speed-value').textContent = `${seconds} s`;
  autoPlaySpeedSlider.setAttribute('aria-valuetext', `${seconds} seconds per move`);
}

// Sincroniza o botão e o indicador visual com o estado do auto play.
function updateAutoPlayStatus(isActive) {
  const autoPlayButton = document.querySelector('#auto-play-button');
  const autoPlayStatus = document.querySelector('.auto-play-status');

  document.querySelectorAll('.move-button').forEach(function (button) {
    button.disabled = isActive;
  });
  autoPlayButton.textContent = isActive ? 'Stop Auto Play' : 'Auto Play';
  autoPlayButton.setAttribute('aria-pressed', String(isActive));
  autoPlayStatus.classList.toggle('is-active', isActive);
  document.querySelector('#auto-play-status-text').textContent =
    isActive ? 'Auto Play is running' : 'Auto Play is off';
}

// Para o temporizador e repõe o botão no estado inicial.
function stopAutoPlay() {
  if (autoPlayIntervalId !== null) {
    window.clearInterval(autoPlayIntervalId);
    autoPlayIntervalId = null;
  }

  updateAutoPlayStatus(false);
}

// Foca, ativa e destaca rapidamente o botão acionado pelo teclado.
function activateFromKeyboard(button) {
  button.focus();
  button.classList.add('keyboard-pressed');
  button.click();
  window.setTimeout(function () {
    button.classList.remove('keyboard-pressed');
  }, 180);
}

// Liga cada botão de jogada à sua ação.
document.querySelectorAll('.move-button').forEach(function (button) {
  button.addEventListener('click', function () {
    playGame(button.dataset.move);
  });
});

// Liga o botão de reset à função que zera o placar.
document.querySelector('#reset-button').addEventListener('click', resetScore);

// Liga o botão de auto play ao temporizador das jogadas.
document.querySelector('#auto-play-button').addEventListener('click', toggleAutoPlay);

// Atualiza o valor apresentado e aplica imediatamente a velocidade escolhida.
document.querySelector('#auto-play-speed').addEventListener('input', function () {
  updateAutoPlaySpeedDisplay();
  localStorage.setItem('rpsAutoPlaySpeed', autoPlaySpeedSlider.value);
  if (autoPlayIntervalId !== null) {
    scheduleAutoPlay();
  }
});

updateAutoPlaySpeedDisplay();

// Liga as setas e Enter aos respetivos botões.
document.addEventListener('keydown', function (event) {
  // Mantém as teclas de navegação do seletor de velocidade a funcionar normalmente.
  if (event.target.id === 'auto-play-speed') {
    return;
  }

  if (
    autoPlayIntervalId !== null &&
    ['ArrowLeft', 'ArrowDown', 'ArrowRight'].includes(event.key)
  ) {
    event.preventDefault();
    return;
  }

  // Quando o auto play está ativo, Enter apenas o para e mantém o placar.
  if (event.key === 'Enter' && autoPlayIntervalId !== null) {
    event.preventDefault();
    stopAutoPlay();
    return;
  }

  // Deixa Enter ativar os botões do tema e do auto play quando têm o foco.
  if (
    event.key === 'Enter' &&
    (event.target.id === 'theme-toggle' || event.target.id === 'auto-play-button')
  ) {
    return;
  }

  // A tecla Enter reinicia o placar sem ativar um botão focado por engano.
  if (event.key === 'Enter') {
    event.preventDefault();
    activateFromKeyboard(document.querySelector('#reset-button'));
    return;
  }

  // A seta para cima alterna o auto play sem repetir enquanto a tecla está premida.
  if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (!event.repeat) {
      activateFromKeyboard(document.querySelector('#auto-play-button'));
    }
    return;
  }

  const movesByArrow = {
    ArrowLeft: 'rock',
    ArrowDown: 'paper',
    ArrowRight: 'scissors'
  };
  const playerMove = movesByArrow[event.key];

  // Só inicia uma jogada se uma das três setas configuradas for pressionada.
  if (playerMove) {
    event.preventDefault();
    const moveButton = document.querySelector(`[data-move="${playerMove}"]`);
    activateFromKeyboard(moveButton);
  }
});

// Mostra o placar recuperado assim que a página termina de carregar.
updateScore();
