if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log('Service Worker registrado'))
    .catch(err => console.log('Erro no Service Worker:', err));
}


document.getElementById('notify-btn').addEventListener('click', () => {
  alert('Você será notificado sobre novidades!');
});