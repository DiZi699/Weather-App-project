const input = document.querySelector("#inpt");
const resultField = document.querySelector("#result");
const searchBtn = document.querySelector("#searchBtn");

function createDataBlocks(className, text, backgroundColor) {
    const div = document.createElement("div");
    div.className = className;
    div.textContent = text;
    if (backgroundColor) {
        div.style.backgroundColor = backgroundColor;
    }
    return div;
}
searchBtn.addEventListener("click", searchTown);

function searchTown(e) {
    fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${input.value}&count=10&language=ru&format=json`
    )
        .then((u) => u.json())
        .then((d) => {
            const city = d.results[0];
            function getBeaufortScale(speedMs) {
                const speedKmh = speedMs * 3.6;
                if (speedKmh < 1) return { scale: 0, color: "#e7f3fe" };
                if (speedKmh <= 5) return { scale: 1, color: "#d4f1c5" };
                if (speedKmh <= 11) return { scale: 2, color: "#b0e57c" };
                if (speedKmh <= 19) return { scale: 3, color: "#ffe57f" };
                if (speedKmh <= 28) return { scale: 4, color: "#ffcc66" };
                if (speedKmh <= 38) return { scale: 5, color: "#ffa07a" };
                if (speedKmh <= 49) return { scale: 6, color: "#ff7f50" };
                if (speedKmh <= 61) return { scale: 7, color: "#ff6347" };
                if (speedKmh <= 74) return { scale: 8, color: "#ff4500" };
                if (speedKmh <= 88) return { scale: 9, color: "#e63946" };
                if (speedKmh <= 102) return { scale: 10, color: "#d00000" };
                if (speedKmh <= 117) return { scale: 11, color: "#9b0000" };
                return { scale: 12, color: "#7f0000" };
            }
            if (city) {
                const { latitude: lat, longitude: lon } = city;

                fetch(
                    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=wind_speed_10m_max,wind_gusts_10m_max&hourly=temperature_2m&forecast_days=3`
                )
                    .then((u) => u.json())
                    .then((d) => {
                        const maxSpeed = d.daily.wind_speed_10m_max;
                        const maxGusts = d.daily.wind_gusts_10m_max;
                        function renderForecast(dataArray) {
                            const speedEl = document.querySelector("#speed");
                            const windEl = document.querySelector("#wind");
                            const glassesEl =
                                document.querySelector("#glasses");

                            speedEl.innerHTML =
                                '<div id="speedTitle">Скорость ветра</div>';
                            windEl.innerHTML =
                                '<div class="gustsTitle">Порыв ветра</div>';
                            glassesEl.innerHTML = "Шкала Бофорта(Балы)";

                            dataArray.forEach((item, index) => {
                                const speedItem = createDataBlocks(
                                    "speedBlock",
                                    `${item.speed} м/с`
                                );
                                const windItem = createDataBlocks(
                                    "windBlock",
                                    `${item.wind} м/с`
                                );
                                const glassesItem = createDataBlocks(
                                    "glassesBlock",
                                    `${item.scale} балл`,
                                    `${item.color}`
                                );

                                speedEl.appendChild(speedItem);
                                windEl.appendChild(windItem);
                                glassesEl.appendChild(glassesItem);
                            });
                        }
                        const dailyData = maxSpeed.map((speed, index) => {
                            const gust = maxGusts[index];
                            const beaufort = getBeaufortScale(speed);
                            return {
                                speed,
                                wind: gust,
                                scale: beaufort.scale,
                                color: beaufort.color,
                            };
                        });
                        renderForecast(dailyData);
                    });
            } else {
                resultField.textContent = "Такого міста немає, оберіть інше";
            }
        })
        .catch((err) => console.log(err));
}
