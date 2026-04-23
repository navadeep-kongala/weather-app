// API Key (get from OpenWeather)
const API_KEY = "2718837d97c4fa5d41939342db61f43e";
const getWeather = async () => {

    const city = document.getElementById("city").value;

    if (!city) {
        alert("Enter city name");
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        console.log(data); // 👈 VERY IMPORTANT (see error)

        // 🔥 Check API response
        if (data.cod !== 200) {
            alert(data.message); // shows exact error
            return;
        }

        document.getElementById("weather").innerHTML =
            `<h2>${city}</h2>
             <p>Temp: ${data.main.temp}°C</p>
             <p>${data.weather[0].description}</p>`;

    } catch (error) {
        console.error(error);
        alert("Network error or API issue");
    }
};