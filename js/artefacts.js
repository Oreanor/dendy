$(document).ready(function(){
	var artefacts = [
		{name: "artefacts/znachok", count: 3},
		{name: "artefacts/steepler_zn", count: 2},
		{name: "artefacts/videoigry", count: 5},
		{name: "artefacts/calendar", count: 4},
		{name: "artefacts/dkmanual", count: 5},
		{name: "artefacts/Ad1", count: 4},
		{name: "artefacts/box", count: 6},
		{name: "artefacts/paket", count: 2},
		{name: "artefacts/cert", count: 2},
		{name: "artefacts/mosposyltorg", count: 2},
		{name: "artefacts/clock", count: 3, extension: ".JPG"},
		{name: "artefacts/talon", count: 3},
	];

	GlobalObj.initGalleryPage(artefacts);
});
