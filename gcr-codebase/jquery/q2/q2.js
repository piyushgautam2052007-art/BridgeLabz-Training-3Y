$(document).ready(function () {

    $(".product").click(function () {
        $(this).toggleClass("highlight");

        if ($(this).attr("data-stock") === "no") {
            alert("This product is out of stock!");
        }
    });

    $(".details").hide();

    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").hide();
        }
    );

    $(".favorite").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });
});
