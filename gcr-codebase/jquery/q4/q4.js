$(document).ready(function () {

    $("#hide").click(function () {
        $(".banner:first").hide();
    });

    $("#show").click(function () {
        $(".banner").show();
    });

    $("#up").click(function () {
        $(".banner").slideUp();
    });

    $("#down").click(function () {
        $(".banner").slideDown();
    });

    $("#fadeIn").click(function () {
        $(".banner").fadeIn();
    });

    $("#fadeOut").click(function () {
        $(".banner").fadeOut();
    });

    let current = 0;
    let banners = $(".banner");

    banners.hide().eq(0).show();

    setInterval(function () {
        banners.eq(current).fadeOut(500);

        current = (current + 1) % banners.length;

        banners.eq(current).fadeIn(500);
    }, 5000);
});
