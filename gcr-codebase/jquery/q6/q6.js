$(document).ready(function () {

    $("#subscriptions").on("click", ".subscribe", function () {
        $(this).text("Unsubscribe");
        $(this).removeClass("subscribe").addClass("unsubscribe");
        $("#message").text("Subscription enabled successfully!");
    });

    $("#subscriptions").on("click", ".unsubscribe", function () {
        $(this).text("Subscribe");
        $(this).removeClass("unsubscribe").addClass("subscribe");
        $("#message").text("Subscription disabled successfully!");
    });

    $("#add").click(function () {
        let topic = $("#newTopic").val().trim();

        if (topic !== "") {
            $("#subscriptions").append(
                '<div class="topic"><span>' + $("<div>").text(topic).html() +
                '</span> <button class="subscribe">Subscribe</button></div>'
            );

            $("#newTopic").val("");
            $("#message").text("New topic added successfully!");
        }
    });

    $("#subscriptions").on("dblclick", ".topic", function () {
        $(this).find("button").off("click");
        $(this).remove();
        $("#message").text("Subscription topic removed!");
    });
});
