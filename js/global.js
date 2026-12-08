var GlobalObj = GlobalObj || {};

(function () {

    for(var i = 0; i < Pages.list.length; i++){
        $("#menu").append('<a class="menuitem" id="m' + i + '" href="' + Pages.list[i].page + '">' + Pages.list[i].shortname.toUpperCase() + '</a>');
    }
    $("#m" + (Pages.list.length-1)).addClass("last");


    var days = ["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];
    var months = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];

    var dt1 = new Date();
    var str = days[dt1.getDay()] + ", " + dt1.getDate() + " " + months[dt1.getMonth()] + " " + dt1.getFullYear() + " года";

    $("#date").html(str);

    /*-----------------------------------------exports-----------------------------------------*/
    this.MainBlock = function (id,header,label,img,link) {
        return('<div class="inlineblock default" id="' + id + '"><div class="innerdef"><a href="' + link + '"><h3 class="picheader">' + header + '</h3><div class="piclabel">' + label + '</div><img src="' + img + '" class="previewpic"></a></div></div>');
    }

    this.scrollToAnchor = function (name){
        $('html, body').animate({scrollTop: $('[name="' + name + '"]').offset().top}, 500);
    }

    this.watchImages = function ($images, source) {
        $images.each(function () {
            var image = this;
            var $image = $(image);
            var $frame = $image.parent(".photo-frame");
            if (!$frame.length) {
                $image.wrap('<span class="photo-frame"></span>');
                $frame = $image.parent();
                $frame.toggleClass("photo-frame-wide", $image.is(".full-image, .cartimg, .previewpic"));
                $image.on("load error", updateSpinner);
            }

            if (source !== undefined && image.getAttribute("src") !== source) {
                $frame.addClass("is-loading");
                image.src = source;
            } else {
                updateSpinner();
            }

            function updateSpinner() {
                $frame.toggleClass("is-loading", !image.complete);
            }
        });
    }

    this.watchImages($("#content img[src]").not(".butt img"));

    this.getGallery = function (container, gallery) {
        var watchImages = this.watchImages;
        var $gallery = $(container);
        var previews = [];
        for (var i = 1; i <= gallery.count; i++) {
            previews.push('<img class="preview" src="' + imagePath(i) + '" alt="Фото ' + i + '">');
        }
        $gallery.append('<div class="previewCont">' + previews.join('') + '</div><img class="full-image">');

        var $previews = $gallery.find(".preview");
        var $image = $gallery.find(".full-image");
        watchImages($previews);
        var current = 0;
        showImage(0);

        $previews.on("click", function () {
            showImage($previews.index(this));
        });
        $image.on("click", function () {
            showImage((current + 1) % gallery.count);
        });

        function imagePath(number) {
            return 'img/' + gallery.name + '_' + number + (gallery.extension || '.jpg');
        }

        function showImage(index) {
            $previews.eq(current).removeClass("activePreview");
            current = index;
            $previews.eq(current).addClass("activePreview");
            $image.attr("alt", 'Фото ' + (current + 1));
            watchImages($image, imagePath(current + 1));
        }
    }

    this.initGalleryPage = function (galleries) {
        var $panels = $("#content-right .dotted");
        var $items = $("#content-left .leftitem");
        var $activePanel = $();
        var $activeItem = $();

        $panels.hide();
        selectItem($items[0]);
        $items.on("click", function () {
            selectItem(this);
        });

        function selectItem(item) {
            $activePanel.hide();
            $activeItem.removeClass("active");
            $activeItem = $(item).addClass("active");
            $activePanel = $panels.filter("#b" + item.id.slice(1)).show();
            $activePanel.find(".gallery:empty").each(function () {
                var gallery = galleries[Number(this.id.slice("gallery".length))];
                if (gallery) {
                    GlobalObj.getGallery(this, gallery);
                }
            });
        }
    }
}).apply(GlobalObj);
