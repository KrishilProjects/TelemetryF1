const ergastBase = 'https://ergast.com/api/f1'; // public race results API
const corsProxy = "https://api.allorigins.win/get?url="; // for telemetry

// Fetch last 5 years of race results
async function fetchRaceResults() {
  const currentYear = new Date().getFullYear();
  const results = [];

  for (let year = currentYear - 5; year < currentYear; year++) {
    try {
      const res = await fetch(`${ergastBase}/${year}.json`);
      const data = await res.json();
      results.push(data);
    } catch (e) {
      console.error(`Failed to fetch year ${year}:`, e);
    }
  }

  return results;
}

// Fetch telemetry data (placeholder using CORS proxy)
async function fetchTelemetry(year, round) {
  try {
    const url = `https://openf1.org/api/v1/${year}/${round}/telemetry`; // adjust if API path differs
    const res = await fetch(corsProxy + encodeURIComponent(url));
    const text = await res.text();
    const data = JSON.parse(text); // AllOrigins returns JSON as string
    return data;
  } catch (e) {
    console.error("Failed to fetch telemetry:", e);
    return { error: "Telemetry not available" };
  }
}
