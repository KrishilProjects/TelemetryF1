const loadResultsBtn = document.getElementById('loadResultsBtn');
const loadTelemetryBtn = document.getElementById('loadTelemetryBtn');

loadResultsBtn.addEventListener('click', async () => {
  output.innerText = 'Loading race results…';
  const results = await fetchRaceResults();
  renderResults(results);
});

loadTelemetryBtn.addEventListener('click', async () => {
  const year = prompt('Enter Year (e.g., 2024):');
  const round = prompt('Enter Round (1=first GP):');
  if (!year || !round) return;

  output.innerText = 'Loading telemetry…';
  const telemetry = await fetchTelemetry(year, round);
  renderTelemetry(telemetry);
});
