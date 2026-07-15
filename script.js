function checkPassword() {

    let pass = document.getElementById("password").value;

    let correct = "08032023";

    if (pass === correct) {

        document.getElementById("message").innerHTML =
            "🥹 Aww... You still remember ❤️";

        document.getElementById("message").style.color = "lime";

        setTimeout(function() {

            window.location.href = "quiz1.html";

        }, 2000);

    } else {

        document.getElementById("message").innerHTML =
            "😤 Wrong!! Itna bhi yaad nahi? Try Again ❤️";

        document.getElementById("message").style.color = "yellow";

    }

}

function checkAnswer(answer) {

    if (answer == "Dobi") {

        document.getElementById("result").innerHTML =
            "🥹 Correct... You know your Dobi so well ❤️";

        document.getElementById("result").style.color = "lime";

        setTimeout(function() {

            window.location.href = "memory1.html";

        }, 2000);

    } else {

        document.getElementById("result").innerHTML =
            "😤 Wrong!! Really DEV? Try again ❤️";

        document.getElementById("result").style.color = "yellow";

    }

}
// ===== Memory 3 Typing Effect =====

const message =
    "Every memory with you becomes my favorite memory. Thank you for loving me, making me smile, and making my world brighter. ❤️";

let i = 0;

function typeMemory() {
    const typing = document.getElementById("typing");

    if (typing && i < message.length) {
        typing.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeMemory, 50);
    }
}

window.onload = function() {
    typeMemory();
};
// ===== Birthday Letter Typing Effect =====

const birthdayLetter = `Happy Birthday, Dev ❤️

Today isn't just your birthday...
It's the day the most wonderful person came into this world.

Thank you for loving me, understanding me, supporting me, and making me smile even on my worst days.

Every memory we've created has become a part of my heart, and I can't wait to create thousands more with you.

No matter what life brings, I hope we always choose each other.

I know I don't always say it enough, but I'm truly grateful to have you.

I hope this little website reminds you how deeply you are loved.

Happy Birthday, my favorite person.

I love you more than words can express.

Forever yours,
Dobi ❤️`;

let letterIndex = 0;

function typeLetter() {
    const letter = document.getElementById("letter");

    if (letter && letterIndex < birthdayLetter.length) {
        letter.innerHTML += birthdayLetter.charAt(letterIndex);
        letterIndex++;
        setTimeout(typeLetter, 35);
    }
}

// Start the letter typing only on letter.html
window.addEventListener("load", function() {
    if (document.getElementById("letter")) {
        typeLetter();
    }
});
// ===== Final Surprise =====

function showSurprise() {

    alert("🎉 HAPPY BIRTHDAY DEV ❤️\n\nI hope this little surprise made you smile.\n\nYou are my favorite person.\n\nI Love You Forever ❤️\n\n- Dobi");

}

function createHeart() {

    const heart = document.createElement("div");
    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 30 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 3 + 3 + "s";

    document
        .getElementById("hearts-container")
        .appendChild(heart);


    setTimeout(() => {
        heart.remove();
    }, 6000);
}


setInterval(createHeart, 100);
const canvas = document.getElementById("fireworks");

if (canvas) {

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;


    let particles = [];


    function createFirework(x, y) {

        for (let i = 0; i < 80; i++) {

            particles.push({
                x: x,
                y: y,
                speed: Math.random() * 5 + 2,
                angle: Math.random() * Math.PI * 2,
                radius: 2,
                alpha: 1
            });

        }

    }


    function animateFireworks() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);


        particles.forEach((p, index) => {

            p.x += Math.cos(p.angle) * p.speed;
            p.y += Math.sin(p.angle) * p.speed;

            p.alpha -= 0.02;


            ctx.beginPath();

            ctx.arc(
                p.x,
                p.y,
                p.radius,
                0,
                Math.PI * 2
            );


            ctx.fillStyle =
                `rgba(255,100,150,${p.alpha})`;

            ctx.fill();


            if (p.alpha <= 0) {
                particles.splice(index, 1);
            }

        });


        requestAnimationFrame(animateFireworks);

    }


    animateFireworks();


    function startFireworks() {

        setInterval(() => {

            let x = Math.random() * canvas.width;
            let y = Math.random() * canvas.height / 2;

            createFirework(x, y);

        }, 700);

    }

}

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;


let particles = [];


function createFirework(x, y) {

    for (let i = 0; i < 80; i++) {

        particles.push({
            x: x,
            y: y,
            speed: Math.random() * 5 + 2,
            angle: Math.random() * Math.PI * 2,
            radius: 2,
            alpha: 1
        });

    }
}


function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);


    particles.forEach((p, index) => {

        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;

        p.alpha -= 0.02;


        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.radius,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            `rgba(255,100,150,${p.alpha})`;

        ctx.fill();


        if (p.alpha <= 0) {
            particles.splice(index, 1);
        }

    });


    requestAnimationFrame(animateFireworks);
}


animateFireworks();



function startFireworks() {

    setInterval(() => {

        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height / 2;

        createFirework(x, y);

    }, 700);

}

function openCard() {

    document.getElementById("surpriseCard").style.display = "block";


    // Start hearts
    setInterval(createHeart, 100);


    // Start fireworks
    startFireworks();


    // Start music
    let song = document.getElementById("birthdaySong");

    song.play();

}

function openGift() {

    document.getElementById("giftBox")
        .style.display = "none";


    document.getElementById("giftMessage")
        .style.display = "block";

}