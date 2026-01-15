// START OF SLIDESHOW SETTINGS 

let slideIndex = 1;

function changeSlide(e) {
  let slides = document.getElementsByClassName('slides');
  let dots = document.getElementsByClassName('dot');
  if (e > slides.length) {
    slideIndex = 1;
  }
  if (e < 1) {
    slideIndex = slides.length;
  }
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
    slides[i].classList.remove('is-visible');
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" dot-active", "");
  }
  dots[slideIndex-1].className += " dot-active";
  slides[slideIndex-1].style.display = "block";
  slides[slideIndex-1].classList.add('is-visible');
}

function navSlides(e) {

  if (e.currentTarget.id === 'logo') {
    changeSlide(slideIndex = 1);
  } else if (e.currentTarget.id === 'home-item') {
    changeSlide(slideIndex = 1);
  } else if (e.currentTarget.id === 'about-item') {
    changeSlide(slideIndex = 2);
  } else if (e.currentTarget.id === 'plan-item') {
    changeSlide(slideIndex = 3);
  } else if (e.currentTarget.id === 'exp-item') {
    changeSlide(slideIndex = 4);
  } else if (e.currentTarget.id === 'cont-item') {
    changeSlide(slideIndex = 5);
  }
}


function currentSlide(e) {
  if (e.currentTarget.id === 'btn1') {
    changeSlide(slideIndex = 1);
  } else if (e.currentTarget.id === 'btn2') {
    changeSlide(slideIndex = 2);
  } else if (e.currentTarget.id === 'btn3') {
    changeSlide(slideIndex = 3);
  } else if (e.currentTarget.id === 'btn4') {
    changeSlide(slideIndex = 4);
  } else if (e.currentTarget.id === 'btn5') {
    changeSlide(slideIndex = 5);
  }
}

function changeBtn(e) {
  if (e.currentTarget.id === 'prev-btn') {
    changeSlide(slideIndex += -1);
  } else if (e.currentTarget.id === 'next-btn') {
    changeSlide(slideIndex += 1);
  }
}

window.addEventListener('load', function() {

  changeSlide(slideIndex);

  const slideBtns = document.getElementsByClassName('btn');
  
  for (btn of slideBtns) {
    btn.addEventListener('click', changeBtn);
  };

  const slideDots = document.getElementsByClassName('dot');

  for (dot of slideDots) {
    dot.addEventListener('click', currentSlide);
  };

  const nav = document.querySelector('nav');
  const navItems = nav.querySelectorAll('li');

  for (item of navItems) {
    item.addEventListener('click', navSlides);
  };

  const navLogo = document.getElementById('logo');

  navLogo.addEventListener('click', navSlides);
});

// END OF SLIDESHOW SETTINGS