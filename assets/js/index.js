const input = document.querySelector("#inpt");
const resultField = document.querySelector("#result");
const searchBtn = document.querySelector("#searchBtn");
const [speed, wind, glasses] = document.querySelectorAll("li");
const uldays = document.querySelector("#days");
const [firstDay, secondDay, thirdDay] = document.querySelectorAll("#days>li");
const speedDataBlocks = document.querySelectorAll(".speedData");
const gustsDataBlocks = document.querySelectorAll(".gustsData");

searchBtn.addEventListener("click", searchTown);

function searchTown(e) {
    fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${input.value}&count=10&language=ru&format=json`
    )
        .then((u) => u.json())
        .then((d) => {
            const city = d.results?.[0];
            if (city) {
                const { latitude: lat, longitude: lon } = city;

                fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=wind_speed_10m_max,wind_gusts_10m_max&hourly=temperature_2m&forecast_days=3`
                )
                    .then((u) => u.json())
                    .then((d) => {
                        const maxSpeed = d.daily.wind_speed_10m_max;
                        const maxGusts = d.daily.wind_gusts_10m_max;

                        maxSpeed.forEach((value, i) => {
                            if (speedDataBlocks[i]) {
                                speedDataBlocks[
                                    i
                                ].textContent += ` ${value} м/с`;
                            }
                        });

                        maxGusts.forEach((value, i) => {
                            if (gustsDataBlocks[i]) {
                                gustsDataBlocks[
                                    i
                                ].textContent += ` ${value} м/с`;
                            }
                        });
                    });
            } else {
                resultField.textContent = "Такого міста немає, оберіть інше";
            }
        })
        .catch((err) => console.log(err));
}
