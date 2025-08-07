let temperatura;
let selecaoUnidade;

function editarTextoId(id, texto) {
    let parametro = document.getElementById(id);
    parametro.innerHTML = texto;
}

function converterTemperatura() {
    temperatura = Number(document.querySelector('input').value);
    selecaoUnidade = document.querySelector('select').value;
    
    let resultadoFahrenheit;
    let resultadoKelvin;
    let resultadoCelsius;

    document.getElementById('reiniciar').removeAttribute('disabled');
    document.getElementById('converter').setAttribute('disabled', true);

    let mensagemCelsius = `Celsius: ${resultadoCelsius}°C`;
    let mensagemFahrenheit;
    let mensagemKelvin;

    if (isNaN(temperatura) || temperatura == '') {
        alert('Nenhum valor inserido!');
    } else {
        if (selecaoUnidade == 'celcius') {
            resultadoFahrenheit = Math.floor((temperatura * 9/5) + 32);
            resultadoKelvin = Math.floor(temperatura + 273.15);
            mensagemFahrenheit = `Fahrenheit: ${resultadoFahrenheit}°F`;
            mensagemKelvin = `Kelvin: ${resultadoKelvin}°K`;
            editarTextoId('tUm', mensagemFahrenheit);
            editarTextoId('tDois', mensagemKelvin);
        } else if (selecaoUnidade == 'fahrenheit') {
            resultadoCelsius = Math.floor((temperatura - 32) * 5/9);
            resultadoKelvin = Math.floor(((temperatura - 32) * 5/9) + 273.15);
            mensagemCelsius = `Celsius: ${resultadoCelsius}°C`;
            mensagemKelvin = `Kelvin: ${resultadoKelvin}°K`;
            editarTextoId('tUm', mensagemCelsius);
            editarTextoId('tDois', mensagemKelvin);
        } else {
            resultadoFahrenheit = Math.floor(((temperatura - 273.15) * 9/5) + 32);
            resultadoCelsius = Math.floor(temperatura - 273.15);
            mensagemFahrenheit = `Fahrenheit: ${resultadoFahrenheit}°F`;
            mensagemCelsius = `Celsius: ${resultadoCelsius}°C`;
            editarTextoId('tUm', mensagemFahrenheit);
            editarTextoId('tDois', mensagemCelsius);
        }
    }
}

function reiniciarConversao() {
    editarTextoId('tUm', '');
    editarTextoId('tDois', '');
    temperatura = document.querySelector('input');
    temperatura.value = '';
    document.getElementById('converter').removeAttribute('disabled');
    document.getElementById('reiniciar').setAttribute('disabled', true);
}