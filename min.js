

   
  
  
        // Event Listener for Enter key
        document.getElementById('cityInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                getWeather();
            }
        });

        // Search specific city
        function searchCity(city) {
            document.getElementById('cityInput').value = city;
            getWeather();
        }

        // Get Weather Function
        async function getWeather() {
            const city = document.getElementById('cityInput').value.trim();
            
            if (!city) {
                showError('الرجاء إدخال اسم المدينة للبحث');
                return;
            }

            hideAll();
            showLoading();

            // Simulate API call with demo data
            setTimeout(() => {
                const weatherData = getDemoWeatherData(city);
                displayWeather(weatherData, city);
                hideLoading();
            }, 1200);
        }

        // Demo Weather Data
        function getDemoWeatherData(city) {
            const weatherDatabase = {
                'القاهرة': { temp: 28, feels: 30, humidity: 45, wind: 15, pressure: 1013, desc: 'صافي ومشمس', icon: '☀️' },
                'cairo': { temp: 28, feels: 30, humidity: 45, wind: 15, pressure: 1013, desc: 'صافي ومشمس', icon: '☀️' },
                'دبي': { temp: 35, feels: 38, humidity: 60, wind: 12, pressure: 1011, desc: 'حار وغائم جزئياً', icon: '⛅' },
                'dubai': { temp: 35, feels: 38, humidity: 60, wind: 12, pressure: 1011, desc: 'حار وغائم جزئياً', icon: '⛅' },
                'لندن': { temp: 15, feels: 13, humidity: 75, wind: 20, pressure: 1015, desc: 'ممطر وبارد', icon: '🌧️' },
                'london': { temp: 15, feels: 13, humidity: 75, wind: 20, pressure: 1015, desc: 'ممطر وبارد', icon: '🌧️' },
                'نيويورك': { temp: 22, feels: 21, humidity: 55, wind: 18, pressure: 1014, desc: 'غائم جزئياً', icon: '☁️' },
                'new york': { temp: 22, feels: 21, humidity: 55, wind: 18, pressure: 1014, desc: 'غائم جزئياً', icon: '☁️' },
                'طوكيو': { temp: 20, feels: 19, humidity: 70, wind: 10, pressure: 1016, desc: 'صافي ومعتدل', icon: '🌤️' },
                'tokyo': { temp: 20, feels: 19, humidity: 70, wind: 10, pressure: 1016, desc: 'صافي ومعتدل', icon: '🌤️' },
                'باريس': { temp: 18, feels: 17, humidity: 65, wind: 14, pressure: 1012, desc: 'غائم', icon: '☁️' },
                'paris': { temp: 18, feels: 17, humidity: 65, wind: 14, pressure: 1012, desc: 'غائم', icon: '☁️' },
                'الرياض': { temp: 32, feels: 34, humidity: 20, wind: 8, pressure: 1010, desc: 'صافي وحار', icon: '☀️' },
                'riyadh': { temp: 32, feels: 34, humidity: 20, wind: 8, pressure: 1010, desc: 'صافي وحار', icon: '☀️' }
            };

            const cityLower = city.toLowerCase();
            return weatherDatabase[cityLower] || weatherDatabase['القاهرة'];
        }

        // Display Weather
        function displayWeather(data, cityName) {
            document.getElementById('cityName').querySelector('span').textContent = cityName;
            document.getElementById('weatherIcon').textContent = data.icon;
            document.getElementById('temperature').textContent = `${Math.round(data.temp)}°C`;
            document.getElementById('description').textContent = data.desc;
            document.getElementById('feelsLike').textContent = `${Math.round(data.feels)}°C`;
            document.getElementById('humidity').textContent = `${data.humidity}%`;
            document.getElementById('windSpeed').textContent = `${data.wind} كم/س`;
            document.getElementById('pressure').textContent = `${data.pressure} hPa`;
            
            document.getElementById('weatherCard').classList.remove('d-none-custom');
        }

        // Show Error
        function showError(message) {
            const errorHtml = `
                <div class="alert alert-danger alert-custom alert-dismissible fade show" role="alert">
                    <i class="fas fa-exclamation-circle"></i>
                    <strong>خطأ!</strong> ${message}
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                </div>
            `;
            document.getElementById('errorAlert').innerHTML = errorHtml;
            
            setTimeout(() => {
                document.getElementById('errorAlert').innerHTML = '';
            }, 4000);
        }

        // Show/Hide Loading
        function showLoading() {
            document.getElementById('loading').classList.remove('d-none-custom');
        }

        function hideLoading() {
            document.getElementById('loading').classList.add('d-none-custom');
        }

        // Hide All
        function hideAll() {
            document.getElementById('weatherCard').classList.add('d-none-custom');
            document.getElementById('errorAlert').innerHTML = '';
        }

        // Load default city on page load
        window.addEventListener('load', function() {
            document.getElementById('cityInput').value = 'القاهرة';
            getWeather();
        });