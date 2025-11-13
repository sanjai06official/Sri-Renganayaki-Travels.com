// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav ul li a');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
    // Animate hamburger lines (optional: cross effect)
    hamburger.classList.toggle('open');
});

// Close menu when a link is clicked (for better UX on mobile)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        hamburger.classList.remove('open');
    });
});

// Optional: Close menu on outside click (for better UX)
document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) {
        nav.classList.remove('active');
        hamburger.classList.remove('open');
    }
});


//slide show

  const images = [
    'images/cymatics-in-sAs0yT4J0v8-unsplash.jpg',
    'images/slide2.jpg',
    'images/slide3.jpg',
    'images/slide4.jpg',
    'images/slide5.jpg',
    'images/slide6.jpg',
    ' images/slide7.jpg',
    'images/slide8.jpg',
    'images/slide9.jpg',
    'images/slide10.jpg',
     'images/slide11.jpg',
     'images/slide12.jpg',
     'images/slide13.jpg', 
     'images/slide14.jpg',
     'images/slide15.jpg',
     'images/slide16.jpg',
     ];

  const slideshow = document.querySelector('.hero-slideshow');
  const dotsContainer = document.querySelector('.dots');

  // Create images
  images.forEach((src, index) => {
    const img = document.createElement('img');
    img.src = src;
    if (index === 0) img.classList.add('active');
    slideshow.appendChild(img);

    // Create dots
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
  });

  const slides = document.querySelectorAll('.hero-slideshow img');
  const dots = document.querySelectorAll('.dot');
  let current = 0;
  let autoSlide;

  function showSlide(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAutoSlide() {
    autoSlide = setInterval(() => {
      showSlide(current + 1);
    }, 4000);
  }

  function stopAutoSlide() {
    clearInterval(autoSlide);
    startAutoSlide();
  }

  // Manual next/prev
  document.querySelector('.next').addEventListener('click', () => {
    showSlide(current + 1);
    stopAutoSlide();
  });

  document.querySelector('.prev').addEventListener('click', () => {
    showSlide(current - 1);
    stopAutoSlide();
  });

  // Dot click
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      stopAutoSlide();
    });
  });

  startAutoSlide();

// small enhancement: fade-in on scroll for modern feel
document.addEventListener('DOMContentLoaded', function(){
const opts = {threshold: 0.1};
const io = new IntersectionObserver((entries) => {
entries.forEach(e => {
if(e.isIntersecting) e.target.classList.add('revealed');
});
}, opts);
document.querySelectorAll('.card, .tile, .why-item, .hero-card').forEach(el => io.observe(el));
});




//van section//

const vans = document.querySelectorAll('.van-card');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const modelText = document.getElementById('van-model');
const seatsText = document.getElementById('van-seats');
const priceText = document.getElementById('van-price');
const descText = document.getElementById('van-desc');

let currentImages = [];
let currentIndex = 0;

// Open lightbox with van details
vans.forEach(van => {
  van.addEventListener('click', () => {
    currentImages = van.dataset.images.split(',');
    currentIndex = 0;
    lightboxImg.src = currentImages[currentIndex];

    modelText.textContent = van.dataset.model;
    seatsText.textContent = van.dataset.seats;
    priceText.textContent = van.dataset.price;
    descText.textContent = van.dataset.desc;

    lightbox.style.display = 'flex';
  });
});

// Close lightbox
closeBtn.addEventListener('click', () => lightbox.style.display = 'none');

// Navigate images
prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  lightboxImg.src = currentImages[currentIndex];
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % currentImages.length;
  lightboxImg.src = currentImages[currentIndex];
});

// Close on outside click
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightbox.style.display = 'none';
});


//contact//

 
   
document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("whatsappForm");

  form.addEventListener("submit", function(e) {
    e.preventDefault(); // prevent form reload

    // Get form data
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validate fields
    if (!name || !phone || !subject || !email || !message) {
      alert("Please fill in all fields before sending.");
      return;
    }

    // 🔹 Your WhatsApp Number (with country code, no + or spaces)
    const whatsappNumber = "919865405045";

    // Encode message for WhatsApp
    const text = `*Sri Renganayaki Travels Enquiry*%0A%0A` +
                 `👤 Name: ${encodeURIComponent(name)}%0A` +
                 `📞 Phone: ${encodeURIComponent(phone)}%0A` +
                 `✉️ Email: ${encodeURIComponent(email)}%0A` +
                 `🧾 Subject: ${encodeURIComponent(subject)}%0A` +
                 `💬 Message: ${encodeURIComponent(message)}`;

    // WhatsApp URL
    const url = `https://wa.me/${whatsappNumber}?text=${text}`;

    // Open WhatsApp (new tab or app)
    window.open(url, "_blank");

    // Optional: Show confirmation popup
    alert("Opening WhatsApp... Please wait.");

    // Do NOT clear form (commented intentionally)
    // form.reset();
  });
});

