# Temperature Converter

A responsive temperature conversion tool built with HTML5, CSS3 and JavaScript.

## Features
- Converts between Celsius, Fahrenheit and Kelvin.
- Dropdown to select the input unit.
- Displays all three temperature values.
- Validates empty and invalid input.
- Rejects temperatures below absolute zero:
  - Celsius: -273.15 °C
  - Fahrenheit: -459.67 °F
  - Kelvin: 0 K
- Responsive, centred layout.

## How to run
1. Download or clone this project.
2. Keep `index.html`, `style.css` and `script.js` in the same folder.
3. Open `index.html` in a web browser.

## Conversion formulas
- °F = (°C × 9/5) + 32
- K = °C + 273.15
- °C = (°F − 32) × 5/9
- °C = K − 273.15

## Example checks
| Input | Celsius | Fahrenheit | Kelvin |
|---|---:|---:|---:|
| 0 °C | 0.00 °C | 32.00 °F | 273.15 K |
| 100 °C | 100.00 °C | 212.00 °F | 373.15 K |
| 25 °C | 25.00 °C | 77.00 °F | 298.15 K |
