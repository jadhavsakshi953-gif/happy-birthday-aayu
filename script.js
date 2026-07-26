// ==========================================
// STARS BACKGROUND
// ==========================================

const stars = document.getElementById("stars");

for (let i = 0; i < 150; i++) {

    const star = document.createElement("span");

    const size = Math.random() * 3 + 1;

    star.style.position = "absolute";
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.borderRadius = "50%";
    star.style.background = Math.random() > 0.7 ? "#d6e8ff" : "white";

    if (size > 2.5) {
        star.style.boxShadow = "0 0 10px white";
    }

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animation =
        `twinkle ${2 + Math.random() * 4}s infinite alternate`;

    stars.appendChild(star);
}



// ==========================================
// FLOATING HEARTS
// ==========================================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = ["❤️","🤍","💕","💖"][Math.floor(Math.random()*4)];

    heart.style.position = "fixed";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.bottom = "-50px";

    heart.style.fontSize = (18 + Math.random()*18) + "px";

    heart.style.opacity = "0.8";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    heart.style.transition = "transform 8s linear, opacity 8s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.transform =
        `translateY(-120vh) rotate(${Math.random()*360}deg)`;

        heart.style.opacity="0";

    },100);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,2500);




// ==========================================
// GET SECTIONS
// ==========================================

const home=document.getElementById("home");

const chapter=document.getElementById("chapter");

const letter=document.getElementById("letter");

const story=document.getElementById("story");

const timeline=document.getElementById("timeline");

const loveSection=document.getElementById("loveSection");

const musicSection=document.getElementById("musicSection");

const finalLetter=document.getElementById("finalLetter");

const ending=document.getElementById("ending");




// ==========================================
// BUTTONS
// ==========================================

const openBtn=document.getElementById("openBtn");

const beginLetter=document.getElementById("beginLetter");

const storyButton=document.getElementById("storyButton");

const beginJourney=document.getElementById("beginJourney");

const loveButton=document.getElementById("loveButton");

const musicButton=document.getElementById("musicButton");

const finalLetterButton=document.getElementById("finalLetterButton");

const endingButton=document.getElementById("endingButton");




// ==========================================
// COMMON FUNCTION
// ==========================================

function openSection(current,next){

    if(current){

        current.classList.add("hidden");

    }

    if(next){

        next.classList.remove("hidden");

        next.classList.remove("fadeIn");

        void next.offsetWidth;

        next.classList.add("fadeIn");

    }

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}
// ==========================================
// NAVIGATION
// ==========================================

if (openBtn) {

    openBtn.addEventListener("click", () => {

        openSection(home, chapter);

        // Music first click (browser allows after user interaction)
        const bgMusic = document.getElementById("bgMusic");

        if (bgMusic) {

            bgMusic.volume = 0.35;

            bgMusic.play().catch(() => {});

        }

    });

}

if (beginLetter) {

    beginLetter.addEventListener("click", () => {

        openSection(chapter, letter);

        startTyping();

    });

}

if (storyButton) {

    storyButton.addEventListener("click", () => {

        openSection(letter, story);

    });

}

if (beginJourney) {

    beginJourney.addEventListener("click", () => {

        openSection(story, timeline);

    });

}

if (loveButton) {

    loveButton.addEventListener("click", () => {

        openSection(timeline, loveSection);

    });

}

if (musicButton) {

    musicButton.addEventListener("click", () => {

        openSection(loveSection, musicSection);

    });

}

if (finalLetterButton) {

    finalLetterButton.addEventListener("click", () => {

        openSection(musicSection, finalLetter);

    });

}

if (endingButton) {

    endingButton.addEventListener("click", () => {

        openSection(finalLetter, ending);

    });

}



// ==========================================
// TYPEWRITER EFFECT
// ==========================================

let typingStarted = false;

function startTyping() {

    if (typingStarted) return;

    typingStarted = true;

    const paragraphs = document.querySelectorAll(".letterPara");

    paragraphs.forEach((para, index) => {

        const original = para.innerHTML;

        para.innerHTML = "";

        setTimeout(() => {

            let i = 0;

            const speed = 12;

            const interval = setInterval(() => {

                para.innerHTML = original.substring(0, i);

                i++;

                if (i > original.length) {

                    clearInterval(interval);

                }

            }, speed);

        }, index * 700);

    });

}



// ==========================================
// FADE OBSERVER
// ==========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.remove("fadeIn");

            void entry.target.offsetWidth;

            entry.target.classList.add("fadeIn");

        }

    });

}, {

    threshold: 0.15

});

document.querySelectorAll("section").forEach(section => {

    observer.observe(section);

});



// ==========================================
// IMAGE HOVER EFFECT
// ==========================================

document.querySelectorAll(".photoGrid img").forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.transform = "scale(1.08)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.transform = "scale(1)";

    });

});



// ==========================================
// BUTTON CLICK ANIMATION
// ==========================================

document.querySelectorAll(".mainButton").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.style.transform = "scale(.95)";

        setTimeout(() => {

            btn.style.transform = "";

        },150);

    });

});
// ==========================================
// PREMIUM CONFETTI
// ==========================================

function launchConfetti() {

    for (let i = 0; i < 180; i++) {

        const piece = document.createElement("div");

        piece.style.position = "fixed";
        piece.style.left = Math.random() * 100 + "vw";
        piece.style.top = "-20px";

        piece.style.width = (6 + Math.random() * 6) + "px";
        piece.style.height = (10 + Math.random() * 8) + "px";

        piece.style.background = [
            "#ff4f91",
            "#ffd166",
            "#06d6a0",
            "#118ab2",
            "#ffffff",
            "#ff8fab"
        ][Math.floor(Math.random() * 6)];

        piece.style.borderRadius = "3px";
        piece.style.zIndex = "9999";
        piece.style.pointerEvents = "none";

        document.body.appendChild(piece);

        const duration = 3500 + Math.random() * 2500;

        piece.animate([
            {
                transform: "translateY(0px) rotate(0deg)",
                opacity: 1
            },
            {
                transform:
                `translate(${(Math.random()-0.5)*300}px,110vh)
                 rotate(${720+Math.random()*720}deg)`,
                opacity: 0
            }

        ],{

            duration: duration,
            easing: "ease-out"

        });

        setTimeout(()=>{

            piece.remove();

        },duration);

    }

}



// ==========================================
// ENDING CONFETTI
// ==========================================

if(endingButton){

    endingButton.addEventListener("click",()=>{

        setTimeout(()=>{

            launchConfetti();

        },500);

    });

}



// ==========================================
// MOUSE HEART EFFECT
// ==========================================

document.addEventListener("click",(e)=>{

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";
    heart.style.left=e.clientX+"px";
    heart.style.top=e.clientY+"px";

    heart.style.fontSize="24px";

    heart.style.pointerEvents="none";

    heart.style.zIndex="9999";

    document.body.appendChild(heart);

    heart.animate([

        {
            transform:"translateY(0px) scale(1)",
            opacity:1
        },

        {
            transform:"translateY(-100px) scale(1.8)",
            opacity:0
        }

    ],{

        duration:1200,
        easing:"ease-out"

    });

    setTimeout(()=>{

        heart.remove();

    },1200);

});




// ==========================================
// RANDOM SPARKLES
// ==========================================

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.innerHTML="✨";

    sparkle.style.position="fixed";

    sparkle.style.left=Math.random()*100+"vw";

    sparkle.style.top=Math.random()*100+"vh";

    sparkle.style.opacity=".7";

    sparkle.style.fontSize=(10+Math.random()*20)+"px";

    sparkle.style.pointerEvents="none";

    sparkle.style.zIndex="5";

    document.body.appendChild(sparkle);

    sparkle.animate([

        {
            transform:"scale(.5)",
            opacity:0
        },

        {
            transform:"scale(1)",
            opacity:1
        },

        {
            transform:"scale(.5)",
            opacity:0
        }

    ],{

        duration:2500

    });

    setTimeout(()=>{

        sparkle.remove();

    },2500);

}

setInterval(createSparkle,1800);




// ==========================================
// PARALLAX EFFECT
// ==========================================

window.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*12;

    const y=(e.clientY/window.innerHeight-.5)*12;

    document.querySelectorAll(".glassCard").forEach(card=>{

        card.style.transform=

        `rotateY(${x}deg) rotateX(${-y}deg)`;

    });

});

window.addEventListener("mouseleave",()=>{

    document.querySelectorAll(".glassCard").forEach(card=>{

        card.style.transform="";

    });

});




// ==========================================
// PHOTO FADE-IN
// ==========================================

const photoObserver=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.animate([

                {
                    opacity:0,
                    transform:"translateY(50px)"
                },

                {
                    opacity:1,
                    transform:"translateY(0)"
                }

            ],{

                duration:900,
                fill:"forwards"

            });

        }

    });

});

document.querySelectorAll(".photoGrid img").forEach(img=>{

    photoObserver.observe(img);

});// ==========================================
// LOADING SCREEN
// ==========================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        setTimeout(()=>{

            loader.style.opacity="0";

            setTimeout(()=>{

                loader.remove();

            },800);

        },1800);

    }

});




// ==========================================
// SMOOTH SCROLL FOR BUTTONS
// ==========================================

document.querySelectorAll(".mainButton").forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.boxShadow="0 15px 35px rgba(255,79,145,.45)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.boxShadow="";

    });

});




// ==========================================
// IMAGE ZOOM ON CLICK
// ==========================================

document.querySelectorAll(".photoGrid img").forEach(img=>{

    img.addEventListener("click",()=>{

        const overlay=document.createElement("div");

        overlay.style.position="fixed";
        overlay.style.inset="0";
        overlay.style.background="rgba(0,0,0,.92)";
        overlay.style.display="flex";
        overlay.style.justifyContent="center";
        overlay.style.alignItems="center";
        overlay.style.zIndex="99999";
        overlay.style.cursor="pointer";

        const image=document.createElement("img");

        image.src=img.src;

        image.style.maxWidth="90%";
        image.style.maxHeight="90%";
        image.style.borderRadius="18px";
        image.style.boxShadow="0 0 35px rgba(255,255,255,.25)";

        overlay.appendChild(image);

        overlay.addEventListener("click",()=>{

            overlay.remove();

        });

        document.body.appendChild(overlay);

    });

});




// ==========================================
// MUSIC FADE IN
// ==========================================

const bgMusic=document.getElementById("bgMusic");

if(bgMusic){

    bgMusic.volume=0;

    function fadeMusic(){

        let volume=0;

        bgMusic.play().catch(()=>{});

        const interval=setInterval(()=>{

            volume+=0.03;

            if(volume>=0.35){

                volume=0.35;

                clearInterval(interval);

            }

            bgMusic.volume=volume;

        },120);

    }

    if(openBtn){

        openBtn.addEventListener("click",fadeMusic,{once:true});

    }

}




// ==========================================
// END MESSAGE
// ==========================================

setTimeout(()=>{

    console.log("%cMade with ❤️ by Sakshi",
    "font-size:18px;color:#ff4f91;font-weight:bold");

},1000);




// ==========================================
// KEYBOARD SHORTCUT
// ==========================================

document.addEventListener("keydown",(e)=>{

    if(e.key==="Home"){

        location.reload();

    }

});




// ==========================================
// PREVENT IMAGE DRAG
// ==========================================

document.querySelectorAll("img").forEach(img=>{

    img.draggable=false;

});




// ==========================================
// FINISHED
// ==========================================

console.log("Website Loaded Successfully ❤️");