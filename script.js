function afficherMessage(text, type ="success"){
	const msg = document.getElementById("messagePaiement");
	if(!msg) return;//si on n'est pas sur la page paiement
	msg.textContent= text;
	msg.classname= "message"+type;
	msg.style.display="block";
	//cache le message apres 3secondes
	setTimout(()=>{
		msg.style.display="none";
	},3000);

}
function showPage(pageId) {
	// body...
	const pages=
	document.queryselectorAll('page');

	pages.forEach(page=>{
		page.classList.remove('active');
	});

	const video=
	document.getElementById("mavideo");
	function lireVideo(){
		video.play();
	}
	function pauseVideo(){
		video.pause();
	}
	const nextpage=

	document.getElementById(pageId);
	setTimout(()=>{
		nextpage.classList.add('active');
	},50);
}
