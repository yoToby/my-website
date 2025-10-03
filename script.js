const showProjectsBtn = document.getElementById('showProjectsBtn');
const hideProjectsBtn = document.getElementById('hideProjectsBtn');


showProjectsBtn.addEventListener('click', () => {
    const applab1 = document.getElementById("project1");
    const applab2 = document.getElementById("project2");
    applab1.toggleAttribute('hidden');
    applab2.toggleAttribute('hidden');
    showProjectsBtn.toggleAttribute('hidden');
    hideProjectsBtn.toggleAttribute('hidden');
});

hideProjectsBtn.addEventListener('click', () => {
    const applab1 = document.getElementById("project1");
    const applab2 = document.getElementById("project2");
    applab1.toggleAttribute('hidden');
    applab2.toggleAttribute('hidden');
    showProjectsBtn.toggleAttribute('hidden');
    hideProjectsBtn.toggleAttribute('hidden');
});


const url = "https://api.open-meteo.com/v1/forecast?latitude=55.6761&longitude=12.5683&current_weather=true";

    async function hentVejr() {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Kunne ikke hente data");
        const data = await response.json();

        const temp = data.current_weather.temperature;
        const wind = data.current_weather.windspeed;

        document.getElementById("weather-text").textContent =
          `København: ${temp}°C`;
      } catch (err) {
        document.getElementById("weather-text").textContent = "Fejl: " + err.message;
      }
    }

    hentVejr();