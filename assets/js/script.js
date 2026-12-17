(function ($) {
  'use strict';

  var $nav = $('.site-nav');

  // Solid navigation once the page is scrolled
  function updateNav() {
    $nav.toggleClass('is-scrolled', $(window).scrollTop() > 24);
  }
  $(window).on('scroll', updateNav);
  updateNav();

  // Solid navigation while the mobile menu is open
  $('#navigation')
    .on('show.bs.collapse', function () { $nav.addClass('is-open'); })
    .on('hidden.bs.collapse', function () { $nav.removeClass('is-open'); });

  // Video popups
  if ($.fn.magnificPopup) {
    $('.popup-youtube').magnificPopup({
      disableOn: 700,
      type: 'iframe',
      mainClass: 'mfp-fade',
      removalDelay: 160,
      preloader: false,
      fixedContentPos: false
    });
  }

  // Working group filter (Shuffle.js)
  var containerEl = document.querySelector('.shuffle-wrapper');
  if (containerEl && window.Shuffle) {
    var shuffle = new window.Shuffle(containerEl, { itemSelector: '.shuffle-item', buffer: 1 });
    $('input[name="shuffle-filter"]').on('change', function (evt) {
      if (evt.currentTarget.checked) {
        shuffle.filter(evt.currentTarget.value);
      }
    });
  }

  // Copy-link share button
  $('[data-copy-link]').on('click', function (e) {
    e.preventDefault();
    var $btn = $(this);
    var url = $btn.data('copy-link');
    var done = function () {
      $btn.addClass('is-copied').attr('aria-label', 'Link copied');
      setTimeout(function () { $btn.removeClass('is-copied').attr('aria-label', 'Copy link'); }, 2000);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(done);
    } else {
      window.prompt('Copy this link:', url);
    }
  });
})(jQuery);
