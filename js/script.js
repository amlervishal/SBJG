/* ========================================================================= */
/*	Footer copyright year: always show the current year.
/*	The HTML holds a static fallback year for browsers without JavaScript.
/* ========================================================================= */
(function () {
  function setCopyrightYear() {
    var year = String(Math.max(2027, new Date().getFullYear()));
    var els = document.querySelectorAll('.copyright-year');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = year;
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setCopyrightYear);
  } else {
    setCopyrightYear();
  }
})();

(function ($) {
  'use strict';

  /* ========================================================================= */
  /*	Page Preloader
  /* ========================================================================= */
  $(window).on('load', function () {
    $('#preloader').fadeOut('slow', function () {
      $(this).remove();
    });
  });


  // navbarDropdown
	if ($(window).width() < 992) {
		$('#navigation .dropdown-toggle').on('click', function () {
			$(this).siblings('.dropdown-menu').animate({
				height: 'toggle'
			}, 300);
		});
  }

  //Hero Slider
  $('.hero-slider').slick({
    autoplay: true,
    infinite: true,
    arrows: true,
    prevArrow: '<button type=\'button\' class=\'prevArrow\'></button>',
    nextArrow: '<button type=\'button\' class=\'nextArrow\'></button>',
    dots: false,
    autoplaySpeed: 9000,
    pauseOnFocus: false,
    pauseOnHover: false
  });
  $('.hero-slider').slickAnimation();

  /* ========================================================================= */
  /*	Portfolio Filtering Hook
  /* =========================================================================  */
  // filter
  setTimeout(function(){
    var containerEl = document.querySelector('.filtr-container');
    var filterizd;
    if (containerEl) {
      filterizd = $('.filtr-container').filterizr({
        filter: 'custom_all'
      });
      // Wait for Filterizr to complete initial layout, then show items
      setTimeout(function() {
        $('.filtr-container').addClass('filterizr-initialized');
      }, 100);
    }
  }, 500);

  /* ========================================================================= */
  /*	Testimonial Carousel
  /* =========================================================================  */
  //Init the slider
  $('.testimonial-slider').slick({
    infinite: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000
  });


  /* ========================================================================= */
  /*	Clients Slider Carousel
  /* =========================================================================  */
  //Init the slider
  $('.clients-logo-slider').slick({
    infinite: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 5,
    slidesToScroll: 1,
    centerMode: true,
    variableWidth: true,
    responsive: [{
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true,
        dots: false
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false
      }
    }
    ]
  });

  /* ========================================================================= */
  /*	Company Slider Carousel
  /* =========================================================================  */
  $('.company-gallery').slick({
    infinite: true,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 5,
    slidesToScroll: 1,
    centerMode: true,
    variableWidth: true,
    responsive: [{
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 667,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false
      }
    }
    ]
  });

  /* ========================================================================= */
  /*	On scroll fade/bounce effect
  /* ========================================================================= */
  var scroll = new SmoothScroll('a[href*="#"]');

  // -----------------------------
  //  Count Up
  // -----------------------------
  function counter() {
    var oTop;
    if ($('.counter').length !== 0) {
      oTop = $('.counter').offset().top - window.innerHeight;
    }
    if ($(window).scrollTop() > oTop) {
      $('.counter').each(function () {
        var $this = $(this),
          countTo = $this.attr('data-count');
        $({
          countNum: $this.text()
        }).animate({
          countNum: countTo
        }, {
          duration: 1000,
          easing: 'swing',
          step: function () {
            $this.text(Math.floor(this.countNum));
          },
          complete: function () {
            $this.text(this.countNum);
          }
        });
      });
    }
  }
  // -----------------------------
  //  On Scroll
  // -----------------------------
  $(window).scroll(function () {
    counter();

    var scroll = $(window).scrollTop();
    if (scroll > 50) {
      $('.navigation').addClass('sticky-header');
    } else {
      $('.navigation').removeClass('sticky-header');
    }
  });


  // Link Previews

  // $(document).ready(function() {
  //   var list = [
      
  //   ];


  //   $.each(list, function (index, url) {
  //     $.get("https://getlinkpreview.onrender.com/?url=" + url, function( response ) {
  //       console.log(response);

  //       var html = '<div class="output">' +
  //                   '<a href="'+ response['ogUrl'] + '" class="link-preview" target="_blank">' +
  //                     '<img src="'+ response['image'] + '">' + 
  //                     '<div class="link-preview-data">' +
  //                       '<div class="title">' + response['title'] + '</div>' +
  //                       '<div class="desc">' + response['description'] + '</div>' +
  //                       '<div class="domain">' + response['domain'] + '</div>' +
  //                   '</a>'
  //                 '</div>';

  //       $(".link-previews").append(html);
  //     });
  //   });
  // });


})(jQuery);

/* ========================================================================= */
/*	button
/* ========================================================================= */

function highlight() {
  $(".btn-01").removeClass("btn-02");
  $(this).addClass("btn-02");
}
$("document").ready(function() {
  $('.btn-01').click(highlight);
})

