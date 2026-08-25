/* =========================================================
   HAPPY BIRTHDAY MOM
   JAVASCRIPT
   ========================================================= */


/* =========================================================
   BACKGROUND FLOWERS
   ========================================================= */

const flowersContainer =
    document.getElementById("flowers");


function createFlower() {

    const flower =
        document.createElement("div");

    flower.className = "flower";

    flower.innerHTML =
        ["🌼", "🌻", "✿", "❀"]
        [Math.floor(Math.random() * 4)];


    flower.style.left =
        Math.random() * 100 + "vw";


    flower.style.fontSize =
        (18 + Math.random() * 15) + "px";


    flower.style.setProperty(
        "--move",
        (-70 + Math.random() * 140) + "px"
    );


    flower.style.animationDuration =
        (8 + Math.random() * 7) + "s";


    flowersContainer.appendChild(flower);


    flower.addEventListener(
        "animationend",
        () => {

            flower.remove();

        }
    );

}


setInterval(
    createFlower,
    800
);


/* =========================================================
   WHITE BALLOONS
   ========================================================= */

const balloonsContainer =
    document.getElementById("balloons");


function createBalloon() {

    const balloon =
        document.createElement("div");

    balloon.className =
        "balloon";


    balloon.style.left =
        Math.random() * 100 + "vw";


    balloon.style.setProperty(
        "--move",
        (-80 + Math.random() * 160) + "px"
    );


    balloon.style.animationDuration =
        (10 + Math.random() * 8) + "s";


    balloonsContainer.appendChild(
        balloon
    );


    balloon.addEventListener(
        "animationend",
        () => {

            balloon.remove();

        }
    );

}


setInterval(
    createBalloon,
    1800
);


/* =========================================================
   ENVELOPE
   ========================================================= */

const envelope =
    document.getElementById("envelope");


const tapText =
    document.getElementById("tapText");


const envelopeSection =
    document.getElementById(
        "envelopeSection"
    );


const letterSection =
    document.getElementById(
        "letterSection"
    );


const memories =
    document.getElementById(
        "memories"
    );


const readAgain =
    document.getElementById(
        "readAgain"
    );


let opened = false;


/* =========================================================
   ✏️ EDIT YOUR MOM'S LETTER HERE
   ========================================================= */

const letterParagraphs = [

    "Happy birthday sa pinaka gwapa nga mama sa tanan:)Thank you sa tanan nimo nga gi buhat sa amoa, sa imohang pag care, og sa imohang sacrifices sa amoa.",
    "Dili man nako ma ingon sa personal, pero thankyou sa imohang sacrifices para sa amoa, sa atong family. Thankyou kay naa ka permi sa mga adlaw nga ga lisud mi, thankyou kay gina suportahan ko nimo sa akong mga gina himo. Bisan ga lisud pud ka dira habang ga trabaho, wala japon mi nimo gi pabay-an.",
    "I hope your birthday is filled with happiness, laughter, good health, and all the beautiful things you deserve. May all your dreams and wishes come true.",
    "I love you so much, Mang:). Thank you for being my mother, my guide, and one of the most important people in my life. Happy Birthday! ❤️🎂"

];


/* =========================================================
   TYPEWRITER
   ========================================================= */

const letterText =
    document.getElementById(
        "letterText"
    );


function typeParagraph(
    text,
    paragraphIndex
) {

    return new Promise(
        resolve => {

            const paragraph =
                document.createElement("p");


            letterText.appendChild(
                paragraph
            );


            let character =
                0;


            function type() {

                if (
                    character <
                    text.length
                ) {

                    paragraph.textContent +=
                        text[character];


                    character++;


                    setTimeout(
                        type,
                        20
                    );

                }

                else {

                    setTimeout(
                        resolve,
                        400
                    );

                }

            }


            type();

        }
    );

}


async function startLetter() {

    letterText.innerHTML = "";


    for (
        let i = 0;
        i < letterParagraphs.length;
        i++
    ) {

        await typeParagraph(
            letterParagraphs[i],
            i
        );

    }

}


/* =========================================================
   OPEN ENVELOPE
   ========================================================= */

envelope.addEventListener(
    "click",
    () => {

        if (opened)
            return;


        opened = true;


        envelope.classList.add(
            "open"
        );


        tapText.style.display =
            "none";


        setTimeout(
            () => {

                envelopeSection.style.display =
                    "none";


                letterSection.classList.add(
                    "show"
                );


                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });


                setTimeout(
                    () => {

                        startLetter();

                    },
                    700
                );


            },
            1100
        );


        setTimeout(
            () => {

                memories.classList.add(
                    "show"
                );


                readAgain.classList.add(
                    "show"
                );

            },
            6500
        );

    }
);


/* =========================================================
   MUSIC
   ========================================================= */

const music =
    document.getElementById(
        "music"
    );


const musicButton =
    document.getElementById(
        "musicButton"
    );


const musicText =
    document.getElementById(
        "musicText"
    );


musicButton.addEventListener(
    "click",
    async () => {

        try {

            if (
                music.paused
            ) {

                await music.play();


                musicText.textContent =
                    "Pause Music";


                musicButton.classList.add(
                    "playing"
                );

            }

            else {

                music.pause();


                musicText.textContent =
                    "Play Music";


                musicButton.classList.remove(
                    "playing"
                );

            }

        }

        catch (error) {

            alert(
                "Make sure yammy.mp4 is inside the same folder as index.html."
            );

            console.log(error);

        }

    }
);


/* =========================================================
   READ AGAIN
   ========================================================= */

document
    .querySelector(
        "#readAgain button"
    )
    .addEventListener(
        "click",
        () => {

            opened = false;


            envelope.classList.remove(
                "open"
            );


            letterSection.classList.remove(
                "show"
            );


            memories.classList.remove(
                "show"
            );


            readAgain.classList.remove(
                "show"
            );


            envelopeSection.style.display =
                "flex";


            tapText.style.display =
                "block";


            letterText.innerHTML =
                "";


            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );