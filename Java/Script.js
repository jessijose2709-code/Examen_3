const imagenes = 
document.querySelectorAll('.galeria img');

imagenes.forEach(img =>{
	img.addEventListener('mouseenter',() =>{
		img.style.transform ='rotate(360deg)scale(1.1)';
	});

	img.addEventListener('mouseleave',() =>{
		img.style.transform ='rotate(0deg) scale(1)';
	});
});