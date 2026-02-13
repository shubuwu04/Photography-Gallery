<script>
let index = 0;
const slides = document.querySelectorAll(".slides img");

function showSlide(i) {
    slides.forEach((slide) => {
        slide.style.display = "none";
    });
    slides[i].style.display = "block";
}

function nextSlide() {
    index++;
    if (index >= slides.length) {
        index = 0;
    }
    showSlide(index);
}

function prevSlide() {
    index--;
    if (index < 0) {
        index = slides.length - 1;
    }
    showSlide(index);
}

setInterval(nextSlide, 3000); // Auto slide every 3 seconds

showSlide(index);
</script>