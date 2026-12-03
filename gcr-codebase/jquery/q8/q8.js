$(document).ready(function () {

    $("#add").click(function () {
        let title = $("#postTitle").val().trim();

        if (title !== "") {
            $("#posts").append(
                $("<article>").addClass("post").text(title)
            );
            $("#postTitle").val("");
        }
    });

    $("#featured").click(function () {
        $("#posts").prepend(
            $("<article>").addClass("post highlight").text("Featured Blog Post")
        );
    });

    $("#remove").click(function () {
        $("#posts .post").last().remove();
    });

    $("#tag").click(function () {
        let post = $("#posts .post").first();

        post.before('<p class="tag">Start of Blog Posts</p>');
        post.after('<p class="tag">End of Featured Post</p>');
    });

    $("#posts").on("DOMNodeInserted", ".post", function () {
        if ($(this).text().toLowerCase().includes("javascript")) {
            $(this).addClass("highlight");
        }
    });

    $("#posts .post").each(function () {
        if ($(this).text().toLowerCase().includes("javascript")) {
            $(this).addClass("highlight");
        }
    });
});
