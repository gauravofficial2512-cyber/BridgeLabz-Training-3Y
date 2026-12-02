$(document).ready(function() {
    $("#addPost").click(function() {
        let title = $("#postTitle").val().trim();

        if (title !== "") {
            let post = $("<article>").addClass("post");
            post.append($("<h3>").text(title));
            post.append($("<p>").text("This is a new blog post."));
            post.append('<button class="tagBefore">Add Tag Before</button>');
            post.append('<button class="tagAfter">Add Tag After</button>');
            $("#postList").append(post);
            $("#postTitle").val("");
        }
    });

    $("#featuredPost").click(function() {
        let title = $("#featuredTitle").val().trim();

        if (title !== "") {
            let post = $("<article>").addClass("post");
            post.append($("<h3>").text(title));
            post.append($("<p>").text("This is a featured blog post."));
            post.append('<button class="tagBefore">Add Tag Before</button>');
            post.append('<button class="tagAfter">Add Tag After</button>');
            $("#postList").prepend(post);
            $("#featuredTitle").val("");
        }
    });

    $("#removePost").click(function() {
        $("#postList .post").last().remove();
    });

    $("#postList").on("click", ".tagBefore", function() {
        let tagName = $("#tagName").val().trim();

        if (tagName !== "") {
            $(this).closest(".post").find("p").before(
                $("<span>").addClass("tag").text(tagName)
            );
        }
    });

    $("#postList").on("click", ".tagAfter", function() {
        let tagName = $("#tagName").val().trim();

        if (tagName !== "") {
            $(this).closest(".post").find("p").after(
                $("<span>").addClass("tag").text(tagName)
            );
        }
    });

    $("#keyword").keyup(function() {
        let keyword = $(this).val().toLowerCase();

        $(".post").removeClass("highlight");

        if (keyword !== "") {
            $(".post").each(function() {
                if ($(this).text().toLowerCase().includes(keyword)) {
                    $(this).addClass("highlight");
                }
            });
        }
    });
});