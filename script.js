





let slides = document.querySelectorAll('.slider img');
let index = 0;
function showSlide(){
slides.forEach(slide => slide.classList.remove('active'));
slides[index].classList.add('active');
index = (index + 1) % slides.length;
}
setInterval(showSlide, 3000);



function orderFlower(name){
alert('You ordered: ' + name);
}



let slide = document.querySelectorAll('.slider img');
let index = 0;

function showSlide(){
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    index = (index + 1) % slides.length;
}

setInterval(showSlide, 3000);


function orderFlower(name){
    alert('You ordered: ' + name);
}
