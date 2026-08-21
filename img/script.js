/* =========================
   SCREEN NAVIGATION
========================= */

function showScreen(screenName) {

    const screens =
        document.querySelectorAll(".screen");

    screens.forEach(function(screen) {

        screen.classList.remove("active");

    });

    const selected =
        document.getElementById(screenName);

    if (selected) {

        selected.classList.add("active");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* =========================
   ANNIVERSARY TIMER
========================= */

/*
   FEBRUARY 15, 2022

   Palitan lang ito kung
   ibang date ang gusto mo.
*/


    const startDate = new Date("2022-03-15T00:00:00");


function updateTimer() {

    const now = new Date();

    let years =
        now.getFullYear()
        - startDate.getFullYear();

    let months =
        now.getMonth()
        - startDate.getMonth();

    let days =
        now.getDate()
        - startDate.getDate();

    let hours =
        now.getHours()
        - startDate.getHours();

    let minutes =
        now.getMinutes()
        - startDate.getMinutes();

    let seconds =
        now.getSeconds()
        - startDate.getSeconds();


    if (seconds < 0) {

        seconds += 60;

        minutes--;

    }


    if (minutes < 0) {

        minutes += 60;

        hours--;

    }


    if (hours < 0) {

        hours += 24;

        days--;

    }


    if (days < 0) {

        months--;

        const previousMonth =
            new Date(
                now.getFullYear(),
                now.getMonth(),
                0
            );

        days +=
            previousMonth.getDate();

    }


    if (months < 0) {

        months += 12;

        years--;

    }


    document.getElementById("years")
        .textContent = years;

    document.getElementById("months")
        .textContent = months;

    document.getElementById("days")
        .textContent = days;

    document.getElementById("hours")
        .textContent = hours;

    document.getElementById("minutes")
        .textContent = minutes;

    document.getElementById("seconds")
        .textContent = seconds;

}


/* START TIMER */

updateTimer();

setInterval(
    updateTimer,
    1000
);