const output = document.getElementById('output');

function renderResults(data) {
  output.innerHTML = '';
  data.forEach(yearData => {
    const year = yearData.MRData?.RaceTable?.season;
    const races = yearData.MRData.RaceTable.Races;
    const yearEl = document.createElement('div');
    yearEl.innerHTML = `<h2>Season ${year}</h2>`;
    
    races.forEach(race => {
      const raceEl = document.createElement('div');
      let html = `<strong>${race.raceName}</strong> (${race.date})<br>`;
      race.Results?.forEach(result => {
        html += `${result.position}. ${result.Driver.familyName} (${result.Constructor.name})<br>`;
      });
      raceEl.innerHTML = html;
      raceEl.style.marginBottom = "1rem";
      yearEl.appendChild(raceEl);
    });

    output.appendChild(yearEl);
  });
}

function renderTelemetry(data) {
  output.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
}
