import axios from "axios";
import inquirer from "inquirer";

// API URL will ends on 1st October
const ApiKey = "9810a851e6524659931161251262409";
const ApiUrl = "https://api.weatherapi.com/v1/current.json";

const getWeather = async(city) => {
    try {
        /*
            here I will insert my API key in this page
            https://www.weatherapi.com/api-explorer.aspx
            This will give the result header, response code and call
        
            // The API response look like this...
            "location": {
                "name": "Khon Kaen",
                "region": "Khon Kaen",
                "country": "Thailand",
                "lat": 16.4333,
                "lon": 102.8333,
                "tz_id": "Asia/Bangkok",
                "localtime_epoch": 1790266525,
                "localtime": "2026-09-24 23:15"
            },
            "current": {
                "last_updated_epoch": 1790265600,
                "last_updated": "2026-09-24 23:00",
                "temp_c": 23.3,
                "temp_f": 73.9,
                "is_day": 0,
                "condition": {
                    "text": "Light rain shower",
                    "icon": "//cdn.weatherapi.com/weather/64x64/night/353.png",
                    "code": 1240
                },
            }        
        */

        const response = await axios.get(ApiUrl, {
            headers: {"Content-Type": "application/json"},
            params: {key: ApiKey, q: city, aqi: "no"}
        });

        const temp = response.data.current.temp_c;
        const condition = response.data.current.condition.text;

        console.log(`Current temperature in ${city} is ${temp}°C`);
        console.log(`Weather condition: ${condition}`);

        return {success: true};
    }
    catch (error) {
        if (error.response) {
            const { status } = error.response;

            switch (status) {
                case 400:
                    return { success: false, message: "Bad request invalid city name", error};
                case 401:
                    return {success: false, message: "Authentication required, check API key", error};
                case 403:
                    return {success: false, message: "Access denied", error};
                case 404:
                    return {success: false, message: "404 not found", error};
                case 500:
                    return {success: false, message: "Server error - please try again", error};
                default:
                    return {success: false, message: `Server error: ${status}`, error};
            }
        } 
        else if (error.request) {
            return {success: false, message: "Network error", error};
        } 
        else {
            return {success: false, message: "Configuration error", error};
        }
    }
}

const showUsage = async () => {
    console.log("Error: Please provide city name");
    console.log("Usage: node weather.js <city_name>");
    console.log("Example: node weather.js 'Khon Kaen'");
    console.log("Note: Use quotes for city names with spaces");
}

const main = async() => {
    const city = process.argv.slice(2).join(" ");

    if (!city) {
        await showUsage();
        process.exit(1);
    }
    else {
        const result = await getWeather(city);

        if (!result.success) {
            console.log(`Error: ${result.message}`);
            process.exit(1);
        }
    }
}

await main();

