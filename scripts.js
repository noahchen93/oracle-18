document.addEventListener('DOMContentLoaded', () => {
    // Initialize the rainfall chart
    initializeRainfallChart();
    
    // Fetch and display current weather data
    fetchCurrentWeather();
    
    // Fetch and display forecast data
    fetchWeatherForecast();
    
    // Initialize the Singapore map data
    initializeMap();
});

function initializeRainfallChart() {
    const ctx = document.getElementById('rainfallChart').getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.7)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0.1)');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: rainfallData.years,
            datasets: [{
                label: 'Annual Rainfall (mm)',
                data: rainfallData.values,
                backgroundColor: gradient,
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                pointBorderColor: '#fff',
                pointRadius: 4,
                pointHoverRadius: 6,
                tension: 0.2,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(38, 38, 44, 0.85)',
                    titleColor: '#fff',
                    bodyColor: '#e5e7eb',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.y !== null) {
                                label += new Intl.NumberFormat('en-US').format(context.parsed.y) + ' mm';
                            }
                            return label;
                        }
                    }
                },
                annotation: {
                    annotations: {
                        line1: {
                            type: 'line',
                            yMin: 2166,
                            yMax: 2166,
                            borderColor: 'rgba(255, 255, 255, 0.5)',
                            borderWidth: 1,
                            borderDash: [5, 5],
                            label: {
                                content: 'Average (2,166 mm)',
                                display: true,
                                position: 'center',
                                backgroundColor: 'rgba(38, 38, 44, 0.7)',
                                color: '#fff',
                                font: {
                                    style: 'normal',
                                }
                            }
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: 'rgba(229, 231, 235, 0.7)',
                        callback: function(value, index, values) {
                            // Show every 5th year for readability
                            return index % 5 === 0 ? this.getLabelForValue(value) : '';
                        }
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.05)'
                    },
                    ticks: {
                        color: 'rgba(229, 231, 235, 0.7)',
                        callback: function(value) {
                            return value + ' mm';
                        }
                    },
                    min: 1500,
                    max: 3500
                }
            },
            interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false
            },
            animation: {
                duration: 2000,
                easing: 'easeOutQuart'
            }
        }
    });
}

async function fetchCurrentWeather() {
    try {
        // In a real application, you would fetch from the actual API
        // Let's simulate a weather API response for demonstration purposes
        
        // Simulating API call delay
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Example weather data (would normally come from the API)
        const weatherData = {
            temperature: 28,
            condition: "Light Rain",
            humidity: 85,
            rainfall: 2.4
        };
        
        // Update the weather display
        updateWeatherDisplay(weatherData);
        
    } catch (error) {
        console.error('Error fetching current weather:', error);
        document.querySelector('.weather-condition').textContent = 'Weather data unavailable';
        document.querySelector('.current-rainfall').textContent = 'Connection error';
    }
}

function updateWeatherDisplay(data) {
    const weatherIcon = document.querySelector('.weather-icon');
    const weatherCondition = document.querySelector('.weather-condition');
    const currentRainfall = document.querySelector('.current-rainfall');
    
    // Set weather icon based on condition
    let iconHTML = '';
    if (data.condition.toLowerCase().includes('rain')) {
        iconHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-rain"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>';
    } else if (data.condition.toLowerCase().includes('cloud')) {
        iconHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>';
    } else {
        iconHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
    }
    
    weatherIcon.innerHTML = iconHTML;
    weatherCondition.textContent = `${data.condition}, ${data.temperature}°C`;
    currentRainfall.textContent = `Humidity: ${data.humidity}% | Rainfall: ${data.rainfall}mm`;
}

async function fetchWeatherForecast() {
    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Example forecast data (would come from the API)
        const forecastData = [
            { 
                period: "Morning", 
                forecast: "Moderate Rain", 
                temperature: "25-28°C",
                probability: 70
            },
            { 
                period: "Afternoon", 
                forecast: "Thundery Showers", 
                temperature: "29-32°C",
                probability: 60
            },
            { 
                period: "Evening", 
                forecast: "Light Rain", 
                temperature: "26-28°C",
                probability: 40
            }
        ];
        
        updateForecastDisplay(forecastData);
        
    } catch (error) {
        console.error('Error fetching forecast:', error);
        document.getElementById('forecastContainer').innerHTML = '<p class="text-gray-400">Forecast data unavailable</p>';
    }
}

function updateForecastDisplay(forecastData) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.innerHTML = '';
    
    forecastData.forEach(item => {
        const forecastItem = document.createElement('div');
        forecastItem.className = 'glass-panel-inner p-4 rounded-lg flex justify-between items-center';
        
        let icon = '';
        if (item.forecast.toLowerCase().includes('thunder')) {
            icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-lightning"><path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"/><path d="m13 12-3 5h4l-3 5"/></svg>';
        } else if (item.forecast.toLowerCase().includes('rain')) {
            icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud-rain"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>';
        } else {
            icon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cloud"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>';
        }
        
        forecastItem.innerHTML = `
            <div class="flex items-center">
                <div class="text-blue-400 mr-3">${icon}</div>
                <div>
                    <div class="font-semibold">${item.period}</div>
                    <div class="text-sm text-gray-300">${item.forecast}</div>
                </div>
            </div>
            <div class="text-right">
                <div class="font-semibold">${item.temperature}</div>
                <div class="text-sm text-gray-300">Rain: ${item.probability}%</div>
            </div>
        `;
        
        forecastContainer.appendChild(forecastItem);
    });
}

function initializeMap() {
    setTimeout(() => {
        const mapOverlay = document.querySelector('.map-overlay');
        
        // Simulate data loading process
        mapOverlay.innerHTML = `
            <div class="glass-panel-inner p-3 rounded-lg text-sm">
                <p class="font-semibold mb-1">Regional Rainfall Data</p>
                <div class="flex items-center justify-between gap-2">
                    <span>Changi: 2.1mm</span>
                    <span>Central: 3.4mm</span>
                    <span>West: 1.8mm</span>
                </div>
            </div>
        `;
    }, 2500);
}
