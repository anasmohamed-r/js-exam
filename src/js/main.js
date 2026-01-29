const allLinks = document.querySelectorAll("nav a");
const allSections = document.querySelectorAll("section");

function clearSelection() {
  const selectedDest = document.getElementById("selected-destination");
  const dashboardInfo = document.getElementById("dashboard-country-info-section");
  
  if (selectedDest) {
    selectedDest.innerHTML = `<span class="no-selection">No country selected</span>`;
  }
  
  if (dashboardInfo) {
    dashboardInfo.innerHTML = "";
  }
}




allLinks.forEach((link) => {
  link.addEventListener("click", function () {
    allSections.forEach((sec) => {
      sec.style.display = "none";
      sec.classList.add("active");
    });

    document.getElementById(link.getAttribute("data-view")).style.display =
      "block";
    document
      .getElementById(link.getAttribute("data-view"))
      .classList.remove("active");
  });
});



async function selectFlag(countryCode) {
  const res = await fetch(`https://flagcdn.com/w40/${countryCode.toLowerCase()}.png`);
  const response = await res.blob();
  console.log(response);
}

selectFlag("EG");








getAvailableCountries();
async function getAvailableCountries() {
  await fetch("https://date.nager.at/api/v3/AvailableCountries")
  
    .then((res) => {
      return res.json();
    })
    .then((response) => {
      // console.log(response)

      let select = document.getElementById("global-country");
      response.forEach((country) => {
        let option = document.createElement("option");
        option.value = country.countryCode;
        option.textContent = ` ${country.name}`;
        select.appendChild(option);
      });
    });
}

async function getCountriesInfo(countryCode) {
  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );
  const response = await res.json();
  console.log(response);

  let country = document.getElementById("selected-destination");
  country.innerHTML = `
        <div class="selected-flag">
                  <img id="selected-country-flag" src="${response[0].flags.png}" >
                </div>
                <div class="selected-info">
                  <span class="selected-country-name" id="selected-country-name">${response[0].name.common}</span>
                  <span class="selected-city-name" id="selected-city-name">• ${response[0].capital}</span>
                </div> 
                <button class="clear-selection-btn" id="clear-selection-btn">
                  <i class="fa-solid fa-xmark"></i>
                </button>

        `;
  
  // Attach event listener to newly created button
  const cancelBtn = document.getElementById("clear-selection-btn");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", clearSelection);
  }
}

// getCountriesInfo("EG");

document.getElementById("global-country").addEventListener("change", (e) => {
  getCountriesInfo(e.target.value);
});

// getCountryDetails("EG");

async function getCountryDetails(countryCode) {
  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );
  const response = await res.json();
  // console.log(response)

  let details = document.getElementById("dashboard-country-info-section");
  details.innerHTML = `<div class="section-card country-info-section" id="dashboard-country-info-section">
            <div class="section-header">
              <h2><i class="fa-solid fa-flag"></i> Country Information</h2>
            </div>
            <div id="dashboard-country-info" class="dashboard-country-info">
              
              <div class="dashboard-country-header">
                <img src="${response[0].flags.png}" alt="Egypt" class="dashboard-country-flag">
                <div class="dashboard-country-title">
                  <h3>${response[0].name.common}</h3>
                  <p class="official-name">${response[0].name.official}</p>
                  <span class="region"><i class="fa-solid fa-location-dot"></i> ${response[0].continents[0]} • ${response[0].subregion}</span>
                </div>
              </div>
              
              <div class="dashboard-local-time">
                <div class="local-time-display">
                  <i class="fa-solid fa-clock"></i>
                  <span class="local-time-value" id="country-local-time">08:30:45 AM</span>
                  <span class="local-time-zone">${response[0].timezones[0]}</span>
                </div>
              </div>
              
              <div class="dashboard-country-grid">
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-building-columns"></i>
                  <span class="label">Capital</span>
                  <span class="value">${response[0].capital}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-users"></i>
                  <span class="label">Population</span>
                  <span class="value">${response[0].population}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-ruler-combined"></i>
                  <span class="label">Area</span>
                  <span class="value">${response[0].area} km²</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-globe"></i>
                  <span class="label">Continent</span>
                  <span class="value">${response[0].continents[0]}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-phone"></i>
                  <span class="label">Calling Code</span>
                  <span class="value">${response[0].idd.root}${response[0].idd.suffixes[0]}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-car"></i>
                  <span class="label">Driving Side</span>
                  <span class="value">${response[0].car.side}</span>
                </div>
                <div class="dashboard-country-detail">
                  <i class="fa-solid fa-calendar-week"></i>
                  <span class="label">Week Starts</span>
                  <span class="value">Saturday</span>
                </div>
              </div>
              
              <div class="dashboard-country-extras">
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">${Object.values(response[0].currencies)[0].name}</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-language"></i> Languages</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">${Object.values(response[0].languages)[0]}</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                  <div class="extra-tags">
                    ${response[0].borders && response[0].borders.length > 0 
                      ? response[0].borders.map(border => `<span class="extra-tag border-tag">${border}</span>`).join('')
                      : '<span class="extra-tag">No bordering countries</span>'}
                  </div>
                </div>
              </div>
              
              <div class="dashboard-country-actions">
                <a href="https://www.google.com/maps/place/${response[0].name.common}" target="_blank" class="btn-map-link">
                  <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
              </div>
              
            </div>
          </div>
        `;
        const cancelBtn = document.getElementById("clear-selection-btn");
  if (cancelBtn) {
    cancelBtn.addEventListener("click", clearSelection);
  }
}

const exploreBtn = document.getElementById("global-search-btn");
exploreBtn.addEventListener("click", () => {
  const countryCode = document.getElementById("global-country").value;
  getCountryDetails(countryCode);
});

async function HolidayConInfo(countryCode) {
  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );
  const response = await res.json();

  document.getElementById("holidays-selection").innerHTML = `
            <div class="view-header-selection">
                <div class="current-selection-badge">
                    <img src="${response[0].flags.png}" alt="${response[0].name.common}" class="selection-flag">
                    <span>${response[0].name.common}</span>
                    <span class="selection-year">2026</span>
                </div>
            </div>
        `;
}

document.getElementById("global-country").addEventListener("change", (e) => {
  HolidayConInfo(e.target.value);
});

async function getHolidaycontent(year, countryCode) {
  const res = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`,
  );
  const response = await res.json();

  const holidaysHTML = response
    .map((holiday) => {
      const date = new Date(holiday.date);
      const day = date.getDate();
      const month = date.toLocaleString("en-US", { month: "short" });
      const dayName = date.toLocaleString("en-US", { weekday: "long" });

      return `
                <div class="holiday-card">
                    <div class="holiday-card-header">
                        <div class="holiday-date-box">
                            <span class="day">${day}</span>
                            <span class="month">${month}</span>
                        </div>
                        <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
                    </div>
                    <h3>${holiday.name}</h3>
                    <div class="holiday-card-footer">
                        <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${dayName}</span>
                        <span class="holiday-type-badge">${holiday.type}</span>
                    </div>
                </div>
            `;
    })
    .join("");

  document.getElementById("holidays-content").innerHTML = holidaysHTML;
}
getHolidaycontent("2026", "US");

document.getElementById("global-country").addEventListener("change", (e) => {
  getHolidaycontent("2026", e.target.value);
});

async function getWeather(
  latitude,
  longitude,
  current,
  hourly,
  daily,
  timezone,
) {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=${current},relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=${hourly},weather_code,precipitation_probability&daily=${daily},temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=${timezone}`,
  );
  const response = await res.json();
  console.log(response);

  let weather = document.getElementById("weather-content");
  weather.innerHTML = `
  
  <div id="weather-content" class="weather-layout">
            <!-- Current Weather Hero -->
            <div class="weather-hero-card weather-sunny">
              <div class="weather-location">
                <i class="fa-solid fa-location-dot"></i>
                <span>Cairo</span>
                <span class="weather-time">${new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</span>
              </div>
              <div class="weather-hero-main">
                <div class="weather-hero-left">
                  <div class="weather-hero-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="weather-hero-temp">
                    <span class="temp-value">${response.current.temperature_2m}</span>
                    <span class="temp-unit">°C</span>
                  </div>
                </div>
                <div class="weather-hero-right">
                  <div class="weather-condition">${response.current.weather_code}</div>
                  <div class="weather-feels">Feels like ${response.current.apparent_temperature}°C</div>
                  <div class="weather-high-low">
                    <span class="high"><i class="fa-solid fa-arrow-up"></i> ${response.daily.temperature_2m_max[0]}°</span>
                    <span class="low"><i class="fa-solid fa-arrow-down"></i> ${response.daily.temperature_2m_min[0]}°</span>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Weather Details Grid -->
            <div class="weather-details-grid">
              <div class="weather-detail-card">
                <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Humidity</span>
                  <span class="detail-value">${response.current.relative_humidity_2m}%</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Wind</span>
                  <span class="detail-value">${response.current.wind_speed_10m} km/h</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                <div class="detail-info">
                  <span class="detail-label">UV Index</span>
                  <span class="detail-value">${response.current.uv_index}</span>
                </div>
              </div>
              <div class="weather-detail-card">
                <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                <div class="detail-info">
                  <span class="detail-label">Precipitation</span>
                  <span class="detail-value">${response.current.precipitation}%</span>
                </div>
              </div>
            </div>
            
            <!-- Hourly Forecast -->
            <div class="weather-section">
              <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
              <div class="hourly-scroll">
                <div class="hourly-item now">
                  <span class="hourly-time">Now</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">${response.hourly.temperature_2m[0]}°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">${new Date().toLocaleTimeString("en-US", { hour: "numeric", hour12: true })} AM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">${response.hourly.temperature_2m[1]}°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">${new Date().toLocaleTimeString("en-US", { hour: "numeric", hour12: true })} AM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">${response.hourly.temperature_2m[2]}°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">${new Date().toLocaleTimeString("en-US", { hour: "numeric", hour12: true })} AM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">${response.hourly.temperature_2m[3]}°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">${new Date().toLocaleTimeString("en-US", { hour: "numeric", hour12: true })} AM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-sun"></i></div>
                  <span class="hourly-temp">${response.hourly.temperature_2m[4]}°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">${new Date().toLocaleTimeString("en-US", { hour: "numeric", hour12: true })} PM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-cloud-sun"></i></div>
                  <span class="hourly-temp">${response.hourly.temperature_2m[5]}°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">${new Date().toLocaleTimeString("en-US", { hour: "numeric", hour12: true })} PM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-cloud-sun"></i></div>
                  <span class="hourly-temp">${response.hourly.temperature_2m[6]}°</span>
                </div>
                <div class="hourly-item">
                  <span class="hourly-time">${new Date().toLocaleTimeString("en-US", { hour: "numeric", hour12: true })} PM</span>
                  <div class="hourly-icon"><i class="fa-solid fa-cloud"></i></div>
                  <span class="hourly-temp">${response.hourly.temperature_2m[7]}°</span>
                </div>
              </div>
            </div>
            
            <!-- 7-Day Forecast -->
            <div class="weather-section">
              <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
              <div class="forecast-list">
                <div class="forecast-day today">
                  <div class="forecast-day-name"><span class="day-label">Today</span><span class="day-date">${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="forecast-temps"><span class="temp-max">25°</span><span class="temp-min">${response.current.temperature_2m}°</span></div>
                  <div class="forecast-precip"></div>
                </div>
                <div class="forecast-day">
                  <div class="forecast-day-name"><span class="day-label">Sun</span><span class="day-date">${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })} </span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="forecast-temps"><span class="temp-max">24°</span><span class="temp-min">${response.daily.temperature_2m}°</span></div>
                  <div class="forecast-precip"></div>
                </div>
                <div class="forecast-day">
                  <div class="forecast-day-name"><span class="day-label">Mon</span><span class="day-date">${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-cloud-sun"></i></div>
                  <div class="forecast-temps"><span class="temp-max">23°</span><span class="temp-min">${response.daily.temperature_2m}°</span></div>
                  <div class="forecast-precip"><i class="fa-solid fa-droplet"></i><span>${response.daily.precipitation}%</span></div>
                </div>
                <div class="forecast-day">
                  <div class="forecast-day-name"><span class="day-label">Tue</span><span class="day-date">${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-cloud"></i></div>
                  <div class="forecast-temps"><span class="temp-max">21°</span><span class="temp-min">${response.daily.temperature_2m}°</span></div>
                  <div class="forecast-precip"><i class="fa-solid fa-droplet"></i><span>${response.daily.precipitation}%</span></div>
                </div>
                <div class="forecast-day">
                  <div class="forecast-day-name"><span class="day-label">Wed</span><span class="day-date">${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="forecast-temps"><span class="temp-max">22°</span><span class="temp-min">${response.daily.temperature_2m}°</span></div>
                  <div class="forecast-precip"></div>
                </div>
                <div class="forecast-day">
                  <div class="forecast-day-name"><span class="day-label">Thu</span><span class="day-date">${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="forecast-temps"><span class="temp-max">24°</span><span class="temp-min">${response.daily.temperature_2m}°</span></div>
                  <div class="forecast-precip"></div>
                </div>
                <div class="forecast-day">
                  <div class="forecast-day-name"><span class="day-label">Fri</span><span class="day-date">${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span></div>
                  <div class="forecast-icon"><i class="fa-solid fa-sun"></i></div>
                  <div class="forecast-temps"><span class="temp-max">25°</span><span class="temp-min">${response.daily.temperature_2m}°</span></div>
                  <div class="forecast-precip">${response.daily.precipitation}%</div>
                </div>
              </div>
            </div>
          </div>`;
}

document
  .getElementById("global-country")
  .addEventListener("change", async (e) => {
    try {
      const countryCode = e.target.value;
      const res = await fetch(
        `https://restcountries.com/v3.1/alpha/${countryCode}`,
      );
      const countryData = await res.json();
      
      const capitalName = countryData[0].capital;
      if (!capitalName) {
        console.error("Capital name not found for country:", countryCode);
        return;
      }
      
      const capitalInfo = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(capitalName)}&count=1&language=en&format=json`,
      );
      const geoData = await capitalInfo.json();

      if (geoData.results && geoData.results.length > 0) {
        getWeather(
          geoData.results[0].latitude,
          geoData.results[0].longitude,
          "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index",
          "temperature_2m,weather_code,precipitation_probability",
          "temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant",
          geoData.results[0].timezone,
          geoData.results[0].name
        );
      } else {
        console.error("No geocoding results found for:", capitalName);
      }
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  });

getWeather(
  40.7128,
  -74.006,
  "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index",
  "temperature_2m,weather_code,precipitation_probability",
  "temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant",
  "America/New_York",
);

async function weatherCounteryInfo(countryCode) {
  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );
  const response = await res.json();

  document.getElementById("weather-coun").innerHTML = `
  <div class="view-header-selection">
              <div class="current-selection-badge">
                <img src="${response[0].flags.png}" alt="${response[0].name.common}" class="selection-flag">
                <span>${response[0].name.common}</span>
                <span class="selection-city">• ${response[0].capital?.[0]}</span>
              </div>
            </div>`;
}

document.getElementById("global-country").addEventListener("change", (e) => {
  weatherCounteryInfo(e.target.value);
});

async function getLongWeekends(year, countryCode) {
  const res = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/${year}/${countryCode}`,
  );
  const response = await res.json();
  console.log(response);

  let car = "";
  for (let index = 0; index < response.length; index++) {
    car += `
   
       <div class="lw-card" style="width: 100%">
              <div class="lw-card-header">
                <span class="lw-badge"><i class="fa-solid fa-calendar-days"></i> ${response[index].dayCount} Days</span>
                <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
              </div>
              <h3>Long Weekend #${index + 1}</h3>
              <div class="lw-dates"><i class="fa-regular fa-calendar"></i> ${response[index].startDate} - ${response[index].endDate}</div>
               ${response[index].bridgeDays.length == 0 ? `<div class="lw-info-box success"><i class="fa-solid fa-check-circle"></i> No extra days off needed!</div>` : ` <div class="lw-info-box warning"><i class="fa-solid fa-info-circle"></i> Requires taking a bridge day off</div>`}
              <div class="lw-days-visual">
                <div class="lw-day"><span class="name">Thu</span><span class="num">${parseInt(response[index].startDate.substring(8, 10))}</span></div>
                <div class="lw-day weekend"><span class="name">Fri</span><span class="num">${parseInt(response[index].startDate.substring(8, 10)) + 1}</span></div>
                <div class="lw-day weekend"><span class="name">Sat</span><span class="num">${parseInt(response[index].startDate.substring(8, 10)) + 2}</span></div>
                <div class="lw-day weekend"><span class="name">Sun</span><span class="num">${parseInt(response[index].startDate.substring(8, 10)) + 3}</span></div>
              </div>
            </div>
   `;
  }
  document.getElementById("lw-content").innerHTML = car;
}


getLongWeekends(2026, "US");

document.getElementById("global-country").addEventListener("change", (e) => {
  getLongWeekends(2026, e.target.value);
});

async function longWeekendsCoun(countryCode, year = "2026") {
  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );
  const countryData = await res.json();

  document.getElementById("longweekend-coun").innerHTML = `
            <img src="${countryData[0].flags.png}" alt="${countryData[0].name.common}" class="selection-flag">
            <span>${countryData[0].name.common}</span>
            <span class="selection-year">${year}</span>
        `;
}

document.getElementById("global-country").addEventListener("change", (e) => {
  longWeekendsCoun(e.target.value, "2026");
});

longWeekendsCoun("EG", "2026");


async function updateSunUI(lat, lng) {
  const today = new Date().toISOString().split('T')[0];
  
  
  const res = await fetch(`https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${today}&formatted=1`);
  const data = await res.json();
  const sun = data.results;

  
  document.getElementById("times").innerHTML = `
    <div class="sun-time-card dawn">
      <div class="icon"><i class="fa-solid fa-moon"></i></div>
      <div class="label">Dawn</div>
      <div class="time">${sun.civil_twilight_begin}</div> <div class="sub-label">Civil Twilight</div>
    </div>
    <div class="sun-time-card sunrise">
      <div class="icon"><i class="fa-solid fa-sun"></i></div>
      <div class="label">Sunrise</div>
      <div class="time">${sun.sunrise}</div>
      <div class="sub-label">Golden Hour Start</div>
    </div>
    <div class="sun-time-card noon">
      <div class="icon"><i class="fa-solid fa-sun"></i></div>
      <div class="label">Solar Noon</div>
      <div class="time">${sun.solar_noon}</div>
      <div class="sub-label">Sun at Highest</div>
    </div>
    <div class="sun-time-card sunset">
      <div class="icon"><i class="fa-solid fa-sun"></i></div>
      <div class="label">Sunset</div>
      <div class="time">${sun.sunset}</div>
      <div class="sub-label">Golden Hour End</div>
    </div>
    <div class="sun-time-card dusk">
      <div class="icon"><i class="fa-solid fa-moon"></i></div>
      <div class="label">Dusk</div>
      <div class="time">${sun.civil_twilight_end}</div> <div class="sub-label">Civil Twilight</div>
    </div>
    <div class="sun-time-card daylight">
      <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
      <div class="label">Day Length</div>
      <div class="time">${sun.day_length}</div>
      <div class="sub-label">Total Daylight</div>
    </div>`;

  // Parse day_length (format: "HH:MM:SS") and calculate percentages
  const dayLengthStr = sun.day_length;
  const [hours, minutes] = dayLengthStr.split(':').map(Number);
  const totalMinutes = hours * 60 + minutes;
  const dayPercent = Math.round((totalMinutes / (24 * 60)) * 100);
  const darkPercent = 100 - dayPercent;
  const parts = [hours, minutes];
  
  document.getElementById("day-len").innerHTML = `
    <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
    <div class="day-progress">
      <div class="day-progress-bar">
        <div class="day-progress-fill" style="width: ${dayPercent}%"></div>
      </div>
    </div>
    <div class="day-length-stats">
      <div class="day-stat">
        <div class="value">${parts[0]}h ${parts[1]}m</div>
        <div class="label">Daylight</div>
      </div>
      <div class="day-stat">
        <div class="value">${dayPercent}%</div>
        <div class="label">of 24 Hours</div>
      </div>
      <div class="day-stat">
        <div class="value">${darkPercent}%</div>
        <div class="label">Darkness</div>
      </div>
    </div>`;
}


document.getElementById("global-country").addEventListener("change", async (e) => {
  const countryCode = e.target.value;
  
  
  const res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
  const countryData = await res.json();
  const capital = countryData[0].capital[0];
  
  
  const Res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${capital}&count=1&language=en&format=json`);
  const Data = await Res.json();
  
  if (Data.results && Data.results.length > 0) {
    updateSunUI(Data.results[0].latitude, Data.results[0].longitude);
  }
});

async function sunTimess(lat, lng, date, formatted) {
   const res = await fetch(
    `https://api.sunrise-sunset.org/json?lat=${lat}&lng=${lng}&date=${date}&formatted=${formatted}`,
  );
  const response = await res.json();
  console.log(response);
document.getElementById("day-len").innerHTML = `

<div class="day-length-card"  id="day-len">
              <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
              <div class="day-progress">
                <div class="day-progress-bar">
                  <div class="day-progress-fill" style="width: 44.6%"></div>
                </div>
              </div>
              <div class="day-length-stats">
                <div class="day-stat">
                  <div class="value">10h 42m</div>
                  <div class="label">Daylight</div>
                </div>
                <div class="day-stat">
                  <div class="value">44.6%</div>
                  <div class="label">of 24 Hours</div>
                </div>
                <div class="day-stat">
                  <div class="value">13h 18m</div>
                  <div class="label">Darkness</div>
                </div>
              </div>
            </div>`
}




sunTimess(40.7128, -74.006, "2023-10-01", 0);


async function suntimesCity(countryCode) {

    const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );
  const countryData = await res.json();


  

  document.getElementById("sun-city").innerHTML = `
  <div class="sun-location">
                  <h2><i class="fa-solid fa-location-dot"></i> ${countryData[0].capital[0]}</h2>
                  <p>Sun times for your selected location</p>
                </div>`


}


document.getElementById("global-country").addEventListener("change", (e) => {
  suntimesCity(e.target.value);
});



async function suntimesCoun(countryCode) {
  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );
  const countryData = await res.json();

  document.getElementById("sun-coun").innerHTML = `
            <div class="view-header-selection">
              <div class="current-selection-badge">
                <img src="${countryData[0].flags.png}" alt="${countryData[0].name.common}" class="selection-flag">
                <span>${countryData[0].name.common}</span>
                <span class="selection-city">• ${countryData[0].capital[0]}</span>
              </div>
            </div>
        `;
}

document.getElementById("global-country").addEventListener("change", (e) => {
  suntimesCoun(e.target.value);
});






// 1. Initialize data
let myPlans = JSON.parse(localStorage.getItem("userPlans")) || [];
let currentFilter = "all";

// Initial load
updatePlansUI();

// 2. Event Delegation for Heart Icons (Global)
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("fa-heart")) {
    const heartIcon = e.target;
    const card = heartIcon.closest(".holiday-card") || heartIcon.closest(".weekend-card") || heartIcon.closest(".event-card");

    if (card) {
      const planData = {
        id: card.getAttribute("data-id"),
        name: card.getAttribute("data-name"),
        date: card.getAttribute("data-date"),
        // Normalize type to match your filter data-attributes: 'holiday', 'event', or 'longweekend'
        type: card.classList.contains("holiday-card") ? "holiday" : 
              card.classList.contains("event-card") ? "event" : "longweekend"
      };

      togglePlan(planData, heartIcon);
    }
  }
});

// 3. Toggle Plan (Add/Remove)
function togglePlan(plan, icon) {
  const index = myPlans.findIndex(p => p.id === plan.id);

  if (index === -1) {
    myPlans.push(plan);
    if(icon) setHeartActive(icon, true);
  } else {
    myPlans.splice(index, 1);
    if(icon) setHeartActive(icon, false);
  }

  saveAndRefresh();
}

function setHeartActive(icon, active) {
  if (active) {
    icon.classList.replace("fa-regular", "fa-solid");
    icon.classList.add("text-danger"); // If you want it red
  } else {
    icon.classList.replace("fa-solid", "fa-regular");
    icon.classList.remove("text-danger");
  }
}

// 4. Update UI, Counts, and Filter
function updatePlansUI() {
  const container = document.getElementById("plans-content");
  if (!container) return;

  // Update Counts
  document.getElementById("filter-all-count").innerText = myPlans.length;
  document.getElementById("filter-holiday-count").innerText = myPlans.filter(p => p.type === "holiday").length;
  document.getElementById("filter-event-count").innerText = myPlans.filter(p => p.type === "event").length;
  document.getElementById("filter-lw-count").innerText = myPlans.filter(p => p.type === "longweekend").length;

  // Filter the list
  const filteredPlans = currentFilter === "all" ? myPlans : myPlans.filter(p => p.type === currentFilter);

  // Handle Empty State
  if (filteredPlans.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
        <h3>${currentFilter === 'all' ? 'No Saved Plans Yet' : 'No saved ' + currentFilter + 's'}</h3>
        <p>Start exploring and save items you like!</p>
      </div>`;
    return;
  }

  // Render Cards
container.innerHTML = filteredPlans.map(plan => `
  <div class="plan-card">
    <div class="plan-badge holiday">
      ${plan.type.toUpperCase()}
    </div>
    
    <div class="plan-card-body">
      <h3 class="plan-title">${plan.name}</h3>
      
      <div class="plan-info">
        <i class="fa-regular fa-calendar"></i>
        <span>${plan.date}</span>
      </div>

      <div class="plan-info text-muted">
        <i class="fa-solid fa-circle-info"></i>
        <span>New Year's Day</span>
      </div>
    </div>

    <button class="plan-remove-btn" onclick="deletePlan('${plan.id}')">
      <i class="fa-solid fa-trash"></i> Remove
    </button>
  </div>
`).join("");
}

// 5. Filter Actions
document.querySelectorAll(".plan-filter").forEach(btn => {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".plan-filter").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    currentFilter = this.getAttribute("data-filter");
    updatePlansUI();
  });
});

// 6. Clear All & Delete
document.getElementById("clear-all-plans-btn")?.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear all saved plans?")) {
    myPlans = [];
    saveAndRefresh();
    // Reset all hearts on the page
    document.querySelectorAll(".fa-solid.fa-heart").forEach(h => setHeartActive(h, false));
  }
});

window.deletePlan = function(id) {
  myPlans = myPlans.filter(p => p.id !== id);
  saveAndRefresh();
  // Find heart on main page and deactivate it
  const mainCardHeart = document.querySelector(`[data-id="${id}"] .fa-heart`);
  if (mainCardHeart) setHeartActive(mainCardHeart, false);
};

function saveAndRefresh() {
  localStorage.setItem("userPlans", JSON.stringify(myPlans));
  updatePlansUI();
}