(() => {
  const formatLeft = (value) => String(Math.max(0, value)).padStart(2, '0');

  const startCountdown = (node) => {
    const targetRaw = node.dataset.countdownEnd;
    if (!targetRaw) return;

    const target = new Date(targetRaw);
    if (Number.isNaN(target.getTime())) return;

    const update = () => {
      const distance = target.getTime() - Date.now();

      if (distance <= 0) {
        node.textContent = '00:00:00';
        return;
      }

      const totalSeconds = Math.floor(distance / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      node.textContent = `${formatLeft(hours)}:${formatLeft(minutes)}:${formatLeft(seconds)}`;
    };

    update();
    setInterval(update, 1000);
  };

  document.querySelectorAll('[data-countdown-end]').forEach(startCountdown);
})();
