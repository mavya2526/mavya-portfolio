const typing = document.getElementById("typing");

const words = [
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "Backend Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {

    currentWord = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex--);

        if (charIndex < 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

typeEffect();


const bgVideo = document.getElementById("bg-video");
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const heroBottom = hero.offsetTop + hero.offsetHeight;

    if (window.scrollY > heroBottom - 100) {
        bgVideo.style.display = "none";
    } else {
        bgVideo.style.display = "block";
    }

});
function openCertificate(image){

    document.getElementById("certificateModal").style.display="flex";

    document.getElementById("certificateImage").src=image;

}

function closeCertificate(){

    document.getElementById("certificateModal").style.display="none";

}

