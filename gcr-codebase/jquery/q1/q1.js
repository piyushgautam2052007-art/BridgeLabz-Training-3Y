$(document).ready(function () {

    let hour = new Date().getHours();
    let message;

    if (hour < 12) {
        message = "Good Morning!";
    } else if (hour < 17) {
        message = "Good Afternoon!";
    } else {
        message = "Good Evening!";
    }

    $("#greeting").text(message);

    $("#change").click(function () {
        $("#greeting").text("Believe in yourself and keep moving forward!");
    });

    $("#toggle").click(function () {
        $("#welcome").toggle();
    });

    $("#greeting").click(function () {
        alert("Welcome to our website!");
    });
});
