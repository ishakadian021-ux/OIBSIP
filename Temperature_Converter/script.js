const form = document.getElementById("converter-form");
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const errorMessage = document.getElementById("error-message");
const resultsSection = document.getElementById("results");

const celsiusOutput = document.getElementById("celsius-result");
const fahrenheitOutput = document.getElementById("fahrenheit-result");
const kelvinOutput = document.getElementById("kelvin-result");

function formatTemperature(value, unit) {
  // Avoid displaying negative zero caused by floating-point rounding.
  const rounded = Math.abs(value) < 0.005 ? 0 : value;
  return `${rounded.toFixed(2)} ${unit}`;
}

function convertToCelsius(value, unit) {
  if (unit === "C") return value;
  if (unit === "F") return (value - 32) * 5 / 9;
  return value - 273.15; // Kelvin
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  errorMessage.textContent = "";
  resultsSection.hidden = true;

  const rawValue = temperatureInput.value.trim();
  const value = Number(rawValue);
  const unit = unitSelect.value;

  if (rawValue === "" || !Number.isFinite(value)) {
    errorMessage.textContent = "Please enter a valid numeric temperature.";
    temperatureInput.focus();
    return;
  }

  // Absolute zero limits in the selected input unit.
  const absoluteZero = {
    C: -273.15,
    F: -459.67,
    K: 0
  };

  if (value < absoluteZero[unit]) {
    const limitText = {
      C: "−273.15 °C",
      F: "−459.67 °F",
      K: "0 K"
    };
    errorMessage.textContent =
      `Temperature cannot be below absolute zero (${limitText[unit]}).`;
    temperatureInput.focus();
    return;
  }

  const celsius = convertToCelsius(value, unit);
  const fahrenheit = (celsius * 9 / 5) + 32;
  const kelvin = celsius + 273.15;

  celsiusOutput.textContent = formatTemperature(celsius, "°C");
  fahrenheitOutput.textContent = formatTemperature(fahrenheit, "°F");
  kelvinOutput.textContent = formatTemperature(kelvin, "K");

  resultsSection.hidden = false;
});
