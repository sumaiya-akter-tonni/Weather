// http://api.weatherapi.com/v1/current.json?key=a504c9891a9943fa99f15604261706&q=Dhaka&aqi=no


const temperatureField = document.querySelector(".temp p");
const locationField = document.querySelector(".time_location p");
const dateandtimeField = document.querySelector(".time_location span");
const conditionField = document.querySelector(".condition p:last-child");
const searchField = document.querySelector(".search_area");
const form = document.querySelector("form");

let target = "Dhaka";

form.addEventListener("submit", searchForLocation);

const fetchResults = async (targetLocation) => {
    try {
        let url = `https://api.weatherapi.com/v1/current.json?key=a504c9891a9943fa99f15604261706&q=${targetLocation}&aqi=no`;

        const res = await fetch(url);
        const data = await res.json();

        console.log(data);

        let locationName = data.location.name;
        let time = data.location.localtime;
        let temp = data.current.temp_c;
        let condition = data.current.condition.text;

        updateDetails(temp, locationName, time, condition);

    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
};

function updateDetails(temp, locationName, time, condition) {

    let splitDate = time.split(" ")[0];
    let splitTime = time.split(" ")[1];

    let currentDay = getDayName(new Date(splitDate).getDay());

    let [hour, minute] = splitTime.split(":");

    hour = parseInt(hour);

    let ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12 || 12;

    let formattedTime = `${hour}:${minute} ${ampm}`;

    temperatureField.innerText = `${temp}°C`;
    locationField.innerText = locationName;

    dateandtimeField.innerText =
        `${formattedTime} | ${currentDay} | ${splitDate}`;

    conditionField.innerText = condition;
}

function searchForLocation(e) {
    e.preventDefault();

    target = searchField.value;

    if (target.trim() !== "") {
        fetchResults(target);
    }
}

function getDayName(number) {
    switch (number) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        default:
            return "";
    }
}

fetchResults(target);