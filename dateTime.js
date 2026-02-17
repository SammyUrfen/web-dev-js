
// Date with current date and time
const now = new Date();
console.log("Current date --> ", now); // 2021-07-07T14:00:00.000Z

// Date with specific date
const specificDate = new Date("2024-12-24T13:59:10");
console.log("Specific date -> ",specificDate); 

// custom date
const customDate = new Date(2022, 11, 3, 23, 50, 10);
                        // year, month(0-11), date (1-31), hours, minutes, seconds
console.log("Custom date ---> ",customDate);

// data extraction from date object
const d = new Date();
console.log("Year -> ", d.getFullYear());
console.log("Month -> ", d.getMonth());
console.log("Date -> ", d.getDate());
console.log("Day -> ", d.getDay());
console.log()
console.log("Hours -> ", d.getHours());
console.log("Minutes -> ", d.getMinutes());
console.log("Seconds -> ", d.getSeconds());
console.log("Milliseconds -> ", d.getMilliseconds());
console.log()
console.log("Time -> ", d.getTime());
console.log("Timezone offset -> ", d.getTimezoneOffset());
console.log()
const date_1 = new Date("2024-11-01")
const date_2 = new Date("2024-11-10")
const diff = date_2 - date_1;
console.log(date_1 , " and ", date_2);

console.log("Difference in hours -> ", diff/(1000*60*60));
console.log("Difference in days -> ", diff/(1000*60*60*24));

// Calculate the time left for a specific date (christmas)
function updateChristmasCountdown() {
    const today = new Date();
    const christmas = new Date("2024-12-25T00:00:00");
    const timeLeft = (christmas - today) / (1000 * 60 * 60 * 24);
    console.clear();
    console.log(`Time left for Christmas -> ${timeLeft.toFixed(2)} days`);
}

// Update every second
setInterval(updateChristmasCountdown, 1000);