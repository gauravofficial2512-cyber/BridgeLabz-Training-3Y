$(document).ready(function() {
    $("#topics").on("click", ".subscribe", function() {
        let topic = $(this).siblings("span").text();
        $(this).prop("disabled", true);
        $(this).siblings(".unsubscribe").prop("disabled", false);
        $("#message").text("Successfully subscribed to " + topic);
    });

    $("#topics").on("click", ".unsubscribe", function() {
        let topic = $(this).siblings("span").text();
        $(this).prop("disabled", true);
        $(this).siblings(".subscribe").prop("disabled", false);
        $("#message").text("Unsubscribed from " + topic);
    });

    $("#addTopic").click(function() {
        let topic = $("#newTopic").val().trim();

        if (topic !== "") {
            let newItem = '<div class="topic"><span>' + topic + '</span><button class="subscribe">Subscribe</button><button class="unsubscribe" disabled>Unsubscribe</button><button class="remove">Remove</button></div>';
            $("#topics").append(newItem);
            $("#message").text("New topic added successfully");
            $("#newTopic").val("");
        } else {
            $("#message").text("Please enter a topic name");
        }
    });

    $("#topics").on("click", ".remove", function() {
        let topic = $(this).siblings("span").text();
        $(this).siblings(".subscribe").off("click");
        $(this).siblings(".unsubscribe").off("click");
        $(this).closest(".topic").remove();
        $("#message").text(topic + " removed successfully");
    });
});