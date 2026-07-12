/* ---------------- LOADING PAGE ---------------- */

const progress = document.getElementById("progress");
const text = document.getElementById("loadingText");
const button = document.getElementById("enterBtn");

if (progress && text && button) {

    const msg = [
        "Initializing...",
        "Loading Assets...",
        "Connecting Database...",
        "Spring Boot Ready...",
        "Portfolio Loaded..."
    ];

    let i = 0;
    let width = 0;

    let load = setInterval(() => {

        width++;

        progress.style.width = width + "%";

        if (width % 20 === 0 && i < msg.length) {
            text.innerHTML = msg[i];
            i++;
        }

        if (width >= 100) {
            clearInterval(load);
            button.style.display = "inline-block";
        }

    }, 40);

button.onclick = function () {
    window.location.href = "home.html";
}
}


/* ---------------- HOME PAGE ---------------- */

const typing = document.getElementById("typing");

if (typing) {

    const words = [
        "Java Full Stack Developer",
        "Spring Boot Developer",
        "Backend Developer",
        "REST API Developer"
    ];

    let word = 0;
    let letter = 0;
    let current = "";

    function type() {

        if (letter < words[word].length) {

            current += words[word][letter];

            typing.innerHTML = current;

            letter++;

            setTimeout(type, 80);

        }

        else {

            setTimeout(erase, 1500);

        }

    }

    function erase() {

        if (letter > 0) {

            current = current.slice(0, -1);

            typing.innerHTML = current;

            letter--;

            setTimeout(erase, 40);

        }

        else {

            word = (word + 1) % words.length;

            setTimeout(type, 300);

        }

    }

    type();

}