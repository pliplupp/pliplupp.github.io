
const clockHours = document.getElementById("hours");
const clockMinutes = document.getElementById("minutes");
const clockSeconds = document.getElementById("seconds");

var doomsday = new Date(Date.UTC(2026, 11, 26, 2, 0, 0));
    var curDate;
    var curHours;
    var curMinutes;
    var curSeconds;
    var timeRemaining;
main();

function main() {


    let interval = setInterval(function() {
        curDate = new Date(Date.now());
        timeRemaining = new Date(doomsday - curDate);
        curHours = timeRemaining.getUTCHours();
        curMinutes = timeRemaining.getUTCMinutes();
        curSeconds = timeRemaining.getUTCSeconds();
        if (timeRemaining < 0) {
            clockHours.textContent = '00';
            clockMinutes.textContent = '00';
            clockSeconds.textContent = '00';
            clearInterval(interval);
        } else {
            clockHours.textContent = curHours;
            clockMinutes.textContent = curMinutes;
            clockSeconds.textContent = curSeconds;
        }
    }, 1000);
}