$(document).ready(function () {

    $(".answer").hide();

    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    $(".question").hover(
        function () {
            $(this).css("color", "blue");
        },
        function () {
            $(this).css("color", "black");
        }
    );

    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    $(".answer input").focus(function () {
        $(this).closest("section").find(".question").css("background", "lightblue");
    });

    $(".answer input").blur(function () {
        $(this).closest("section").find(".question").css("background", "lightgray");
    });
});
