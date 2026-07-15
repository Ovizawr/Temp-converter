const celsiusTemp = document.getElementById("celsius");
const fahrenheitTemp = document.getElementById("fahrenheit");
const kelvinTemp = document.getElementById("kelvin");

function convertTemp(event) {
    const currentValue = +event.target.value;

    switch (event.target.name) {
        case "celsius":
            kelvinTemp.value = (currentValue + 273.15).toFixed(2);
            fahrenheitTemp.value = (currentValue * 1.8 + 32).toFixed(2);
            break;
        case "fahrenheit":
            celsiusTemp.value = ((currentValue - 32) / 1.8).toFixed(2);
            kelvinTemp.value = ((currentValue - 32) / 1.8 + 273.15).toFixed(2);
            break;
        case "kelvin":
            celsiusTemp.value = (currentValue - 273.32).toFixed(2);
            fahrenheitTemp.value = ((currentValue - 273.15) * 1.8 + 32).toFixed(2);
            break;
        default:
            break;
    }
}

celsiusTemp.addEventListener("input", convertTemp);
fahrenheitTemp.addEventListener("input", convertTemp);
kelvinTemp.addEventListener("input", convertTemp);