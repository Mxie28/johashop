(function (TSH) {
    "use strict";
    
    // Dropdown on mouse hover
    TSH(document).ready(function () {
        function toggleNavbarMethod() {
            if (TSH(window).width() > 992) {
                TSH('.navbar .dropdown').on('mouseover', function () {
                    TSH('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    TSH('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                TSH('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        TSH(window).resize(toggleNavbarMethod);
    });
    
    
    // Back to top button
    TSH(window).scroll(function () {
        if (TSH(this).scrollTop() > 100) {
            TSH('.back-to-top').fadeIn('slow');
        } else {
            TSH('.back-to-top').fadeOut('slow');
        }
    });
    TSH('.back-to-top').click(function () {
        TSH('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Vendor carousel
    TSH('.vendor-carousel').owlCarousel({
        loop: true,
        margin: 29,
        nav: false,
        autoplay: true,
        smartSpeed: 1000,
        responsive: {
            0:{
                items:2
            },
            576:{
                items:3
            },
            768:{
                items:4
            },
            992:{
                items:5
            },
            1200:{
                items:6
            }
        }
    });


    // Related carousel
    TSH('.related-carousel').owlCarousel({
        loop: true,
        margin: 29,
        nav: false,
        autoplay: true,
        smartSpeed: 1000,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:2
            },
            768:{
                items:3
            },
            992:{
                items:4
            }
        }
    });


    // Testimonials carousel
    TSH(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        margin: 24,
        dots: true,
        loop: true,
        nav : false,
        responsive: {
            0:{
                items:1
            },
            576:{
                items:2
            },
            768:{
                items:3
            },
            992:{
                items:4
            }
        }
    });


    // Product Quantity
    TSH('.quantity button').on('click', function () {
        var button = TSH(this);
        var oldValue = button.parent().parent().find('input').val();
        if (button.hasClass('btn-plus')) {
            var newVal = parseFloat(oldValue) + 1;
        } else {
            if (oldValue > 0) {
                var newVal = parseFloat(oldValue) - 1;
            } else {
                newVal = 0;
            }
        }
        button.parent().parent().find('input').val(newVal);
    });
    
})(jQuery);

