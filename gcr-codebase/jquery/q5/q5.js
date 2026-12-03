$(document).ready(function () {

    $(".manager").click(function () {
        $(this).siblings(".employee").addClass("highlight");
    });

    $(".employee").hover(
        function () {
            $(this).find(".contact").show();
        },
        function () {
            $(this).find(".contact").hide();
        }
    );

    $(".department h2").click(function () {
        $(this).parent().children(".team").children().css("background", "lightblue");
    });

    $("#random").click(function () {
        let employees = $(".employee:not(.manager)");
        let randomIndex = Math.floor(Math.random() * employees.length);

        employees.removeClass("highlight");
        employees.eq(randomIndex).addClass("highlight");
        employees.eq(randomIndex).siblings().addClass("highlight");
    });

    $("#collapse").click(function () {
        $(".team").each(function () {
            $(this).parent().find(".employee").toggle();
        });
    });
});
