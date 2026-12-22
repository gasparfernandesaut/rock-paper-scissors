// Limpa apenas os dados guardados por este jogo, após confirmação.
document.querySelector('#full-reset-button').addEventListener('click', function () {
  const confirmed = window.confirm(
    'Reset game scores, history, result, and speed? Your current theme will be kept.'
  );

  if (!confirmed) {
    return;
  }

  // Para o auto play antes de apagar dados que uma jogada poderia voltar a guardar.
  const autoPlayButton = document.querySelector('#auto-play-button');
  if (autoPlayButton && autoPlayButton.getAttribute('aria-pressed') === 'true') {
    autoPlayButton.click();
  }

  localStorage.setItem('rpsTheme', document.body.dataset.theme);

  [
    'rpsHistory',
    'rpsScore',
    'rpsResult',
    'rpsAutoPlaySpeed'
  ].forEach(function (key) {
    localStorage.removeItem(key);
  });

  window.location.reload();
});
