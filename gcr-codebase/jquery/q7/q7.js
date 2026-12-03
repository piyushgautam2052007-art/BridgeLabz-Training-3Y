$(document).ready(function () {

    $("#search").keyup(function () {
        let value = $(this).val().toLowerCase();
        let count = 0;

        $(".course").each(function () {
            let text = $(this).text();

            if (text.toLowerCase().includes(value)) {
                $(this).show();
                count++;

                $(this).css("background", "yellow");
            } else {
                $(this).hide();
                $(this).css("background", "white");
            }
        });

        $("#count").text(count);
    });

    $("#clear").click(function () {
        $("#search").val("");
        $(".course").show().css("background", "white");
        $("#count").text($(".course").length);
    });
});
