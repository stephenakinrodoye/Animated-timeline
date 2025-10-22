$(document).ready(function () {
  // Function to check if an element is in the viewport
  function isInViewport(element) {
    let elementTop = $(element).offset().top;
    let elementBottom = elementTop + $(element).outerHeight();

    let viewportTop = $(window).scrollTop();
    let viewportBottom = viewportTop + $(window).height();

    return elementBottom > viewportTop && elementTop < viewportBottom;
  }

  // Show events on scroll
  function revealTimelineEvents() {
    $(".timeline-event").each(function () {
      if (isInViewport(this) && $(this).hasClass("hidden")) {
        $(this).removeClass("hidden").hide().fadeIn(1000);
      }
    });
  }

  // Initial check
  revealTimelineEvents();

  // On scroll
  $(window).on("scroll", function () {
    revealTimelineEvents();
  });
});
