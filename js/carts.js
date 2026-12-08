$(document).ready(function(){
	var cartNames = Carts.list.map(function(cart){
		return cart.name.toLowerCase();
	});
	var $catalog = $("#cartcont");
	var $letters = $("#lettercont");
	var $search = $("#s0");
	var currentLetter = "A";
	var lastQuery;
	var lastLetter;

	var availableLetters = {};
	cartNames.forEach(function(name, index){
		availableLetters[name.charAt(0).toUpperCase()] = true;
		if (Carts.list[index].type === "multicart") {
			availableLetters["№"] = true;
		}
	});

	var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ№".split("").map(function(letter){
		var disabled = availableLetters[letter] ? "" : " disabled";
		return '<button type="button" class="letter" aria-pressed="false"' + disabled + '>' + letter + '</button>';
	});
	$letters.html(letters.join("")).on("click", ".letter", function(){
		currentLetter = $(this).text();
		$search.val("");
		renderResults();
	});

	$search.on("input", renderResults);
	$("#search").on("submit", function(event){
		event.preventDefault();
		renderResults();
	});

	$catalog.on("click", ".cartimg", function(){
		var $image = $(this);
		var $card = $image.closest(".cart");
		var cart = Carts.list[$card.attr("data-cart")];
		var version = Number($card.attr("data-version"));
		var back = $card.attr("data-back") !== "true";
		$card.attr("data-back", String(back));
		GlobalObj.watchImages($image, imagePath(cart, version, back));
	});

	$catalog.on("click", ".cartsnum", function(){
		var $toggle = $(this);
		var $card = $toggle.closest(".cart");
		var index = Number($card.attr("data-cart"));
		var isOpen = $toggle.attr("aria-expanded") === "true";

		if (isOpen) {
			$card.nextUntil(":not(.cartvars)").remove();
		} else {
			var variants = [];
			for (var version = Number(Carts.list[index].versions); version >= 2; version--) {
				variants.push(renderCard(index, version));
			}
			var $variants = $(variants.join(""));
			$card.after($variants);
			GlobalObj.watchImages($variants.find(".cartimg"));
		}
		$toggle.attr("aria-expanded", String(!isOpen)).toggleClass("inverse", !isOpen);
	});

	renderResults();

	function renderResults() {
		var query = $.trim($search.val()).toLowerCase();
		if (query === lastQuery && currentLetter === lastLetter) {
			return;
		}
		lastQuery = query;
		lastLetter = currentLetter;

		$letters.children().each(function(){
			$(this).attr("aria-pressed", String(!query && this.textContent === currentLetter));
		});

		var cards = [];
		cartNames.forEach(function(name, index){
			var matches = query ? name.indexOf(query) !== -1 : matchesLetter(name, Carts.list[index]);
			if (matches) {
				cards.push(renderCard(index, 1));
			}
		});
		$catalog.html(cards.length ? cards.join("") : '<p>Картриджи не найдены.</p>');
		GlobalObj.watchImages($catalog.find(".cartimg"));
	}

	function matchesLetter(name, cart) {
		if (currentLetter === "№") {
			return cart.type === "multicart";
		}
		return name.charAt(0).toUpperCase() === currentLetter;
	}

	function imagePath(cart, version, back) {
		var suffix = version === 1 ? "" : "_v" + version;
		return "img/carts/" + cart.filename + suffix + (back ? "_back.jpg" : ".jpg");
	}

	function renderCard(index, version) {
		var cart = Carts.list[index];
		var id = "c" + index + (version === 1 ? "" : "_" + version);
		var variantClass = version === 1 ? "" : " cartvars";
		var moreVersions = Number(cart.versions) - 1;
		var toggle = "";
		if (version === 1 && moreVersions > 0) {
			toggle = '<button type="button" class="cartsnum" aria-expanded="false" aria-label="Варианты картриджа">+' + moreVersions + '</button>';
		}
		return '<div class="cart inlineblock default' + variantClass + '" id="' + id + '" data-cart="' + index +
			'" data-version="' + version + '"><div class="innerdef"><div class="carttitle">' + cart.name +
			'</div><img class="cartimg" loading="lazy" src="' + imagePath(cart, version, false) + '" alt="Картридж">' +
			toggle + '</div></div>';
	}
});
