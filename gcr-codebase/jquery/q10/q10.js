$(document).ready(function () {

    let registeredEmails = ["test@example.com", "admin@example.com"];

    $("#register").submit(function (event) {
        event.preventDefault();

        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let password = $("#password").val();

        let valid = true;

        $("input").css("border", "1px solid gray");

        if (name === "") {
            $("#name").css("border", "2px solid red");
            valid = false;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            $("#email").css("border", "2px solid red");
            valid = false;
        }

        if (registeredEmails.includes(email.toLowerCase())) {
            $("#email").css("border", "2px solid red");
            $("#message").text("Email is already registered.");
            valid = false;
        }

        if (password.length < 8) {
            $("#password").css("border", "2px solid red");
            valid = false;
        }

        if (valid) {
            registeredEmails.push(email.toLowerCase());
            $("#message").text("Registration successful!");
            $("#register")[0].reset();
        } else if (!registeredEmails.includes(email.toLowerCase())) {
            $("#message").text("Please correct the highlighted fields.");
        }
    });
});
