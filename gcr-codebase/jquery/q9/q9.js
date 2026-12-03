jq1(document).ready(function () {

    let slide = 1;

    setInterval(function () {
        slide++;
        if (slide > 5) {
            slide = 1;
        }
        jq1("#slide").text("Slide " + slide);
    }, 3000);

    jq1(".widget").click(function () {
        jq1(".widget").removeClass("active");
        jq1(this).addClass("active");
    });
});

jq2(document).ready(function () {

    jq2("#notify").click(function () {
        jq2("#modal").fadeIn();
    });

    jq2("#close").click(function () {
        jq2("#modal").fadeOut();
    });

    jq2(".widget").hover(
        function () {
            let message = jq2(this).attr("title");
            jq2(this).attr("data-tooltip", message);
        },
        function () {
            jq2(this).removeAttr("data-tooltip");
        }
    );
});
