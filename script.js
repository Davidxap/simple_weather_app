// Esperamos a que el documento esté completamente cargado
$(document).ready(function() {
    
    //API Key de OpenWeatherMap 
    const API_KEY = 'TU_API_KEY_AQUI';
    const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
    
    // Seleccionamos los elementos del DOM
    const $cityInput = $('#cityInput');
    const $searchBtn = $('#searchBtn');
    const $weatherInfo = $('#weatherInfo');
    const $errorMessage = $('#errorMessage');
    const $loader = $('#loader');
    
    /**
     * Función principal para obtener el clima
     * @param {string} cityName - Nombre de la ciudad
     */
    function getWeather(cityName) {
        // Validar que el usuario ingresó algo
        if (!cityName.trim()) {
            showError('Por favor, ingresa el nombre de una ciudad');
            return;
        }
        
        // Mostrar loader y ocultar otros elementos
        showLoader();
        hideError();
        hideWeatherInfo();
        
        // Hacer la petición AJAX con jQuery
        $.ajax({
            url: API_URL,
            method: 'GET',
            data: {
                q: cityName,
                appid: API_KEY,
                units: 'metric', // Para obtener temperatura en Celsius
                lang: 'es' // Descripciones en español
            },
            success: function(data) {
                // Si la petición es exitosa, mostramos los datos
                displayWeather(data);
                hideLoader();
            },
            error: function(xhr) {
                // Manejar diferentes tipos de errores
                hideLoader();
                
                if (xhr.status === 404) {
                    showError('Ciudad no encontrada. Verifica el nombre e intenta nuevamente.');
                } else if (xhr.status === 401) {
                    showError('Error de autenticación. Verifica tu API Key.');
                } else {
                    showError('Error al obtener los datos del clima. Intenta nuevamente.');
                }
            }
        });
    }
    
    /**
     * Mostrar la información del clima en pantalla
     * @param {object} data - Datos de la API
     */
    function displayWeather(data) {
        // Extraer los datos que necesitamos
        const cityName = data.name;
        const country = data.sys.country;
        const temp = Math.round(data.main.temp);
        const feelsLike = Math.round(data.main.feels_like);
        const humidity = data.main.humidity;
        const description = data.weather[0].description;
        const icon = data.weather[0].icon;
        const windSpeed = Math.round(data.wind.speed * 3.6); // Convertir m/s a km/h
        
        // Actualizar el DOM con los datos
        $('#cityName').text(`${cityName}, ${country}`);
        $('#temp').text(temp);
        $('#description').text(description);
        $('#humidity').text(`${humidity}%`);
        $('#feelsLike').text(`${feelsLike}°C`);
        $('#windSpeed').text(`${windSpeed} km/h`);
        $('#weatherIcon').attr('src', `https://openweathermap.org/img/wn/${icon}@2x.png`);
        
        // Mostrar la sección del clima
        showWeatherInfo();
    }
    
    /**
     * Funciones auxiliares para mostrar/ocultar elementos
     */
    function showWeatherInfo() {
        $weatherInfo.removeClass('hidden');
    }
    
    function hideWeatherInfo() {
        $weatherInfo.addClass('hidden');
    }
    
    function showLoader() {
        $loader.removeClass('hidden');
    }
    
    function hideLoader() {
        $loader.addClass('hidden');
    }
    
    function showError(message) {
        $errorMessage.text(message).removeClass('hidden');
    }
    
    function hideError() {
        $errorMessage.addClass('hidden');
    }
    
    /**
     * Event Listeners
     */
    
    // Cuando se hace clic en el botón de buscar
    $searchBtn.on('click', function() {
        const cityName = $cityInput.val();
        getWeather(cityName);
    });
    
    // Cuando se presiona Enter en el input
    $cityInput.on('keypress', function(e) {
        if (e.which === 13) { // 13 es el código de la tecla Enter
            e.preventDefault(); // Prevenir que se refresque la página
            const cityName = $cityInput.val();
            getWeather(cityName);
        }
    });
    
    // Limpiar error cuando el usuario empieza a escribir
    $cityInput.on('input', function() {
        hideError();
    });
    
});