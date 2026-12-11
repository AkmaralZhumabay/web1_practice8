$(document).ready(function () {

    // Show and hide the box
    $("#btnShow").click(function () {
        $("#box").show();
    });

    $("#btnHide").click(function () {
        $("#box").hide();
    });

    // Change text
    $("#btnText").click(function () {
        $("#message").text("Welcome to jQuery!");
    });

    // Change style and add a class
    $("#btnStyle").click(function () {
        $("#box").css("background-color", "lightblue");
        $("#message").addClass("highlight");
    });

    // Remove the class and reset the style
    $("#btnReset").click(function () {
        $("#box").css("background-color", "");
        $("#message").removeClass("highlight");
    });

    // Custom animation
    $("#btnAnimate").click(function () {
        $("#box").show().animate({
            left: "250px",
            opacity: 0.5
        }, 1000);
    });

    // Fade effect
    $("#btnFade").click(function () {
        $("#photo").fadeToggle(800);
    });

    // Slide effect
    $("#btnSlide").click(function () {
        $("#panel").slideToggle(600);
    });

    // Chained effects
    $("#btnChain").click(function () {
        $("#box")
            .fadeOut(400)
            .fadeIn(400)
            .slideUp(400)
            .slideDown(400);
    });

    // Hover events
    $("#btnHover").mouseenter(function () {
        $(this).text("Mouse is here!");
        $(this).css("background-color", "green");
    });

    $("#btnHover").mouseleave(function () {
        $(this).text("Hover Over Me");
        $(this).css("background-color", "");
    });

    // Bonus: Live text update
    $("#userInput").keyup(function () {
        let text = $(this).val();
        $("#liveText").text(text);
    });

    // Bonus: Add new elements
    $("#btnAdd").click(function () {
        $("#itemList").append("<li>New Item</li>");
    });

    // Select elements by tag
    $("h3").css("color", "#284b63");

    // Select elements by class
    $(".controls").css("border-color", "#b8d5e5");

});
