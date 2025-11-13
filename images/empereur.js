const background = document.getElementById("background_empereur");
const continue_var = document.getElementById("continue_empereur");

const frames = [
    "images/scene_3/empereur/empereur_1.png",
    "images/scene_3/empereur/empereur_2.jpg",
    "images/scene_3/empereur/empereur_3.jpg",
    "images/scene_3/empereur/empereur_4.jpg",
    "images/scene_3/empereur/empereur_5.jpg"
]

frames.forEach(src => {
    const img = new Image();
    img.src = src;
})

let i = 0;
window.onload = function() {
    let interval = setInterval(() => {
        background.style.backgroundImage = `url(${frames[i]})`;
        i++;
        console.log(frames[i]);
        if (i >= frames.length) {
            clearInterval(interval);
            console.log("Finished");

            let count = 0;
            interval = setInterval(() => {
                count++;
                if (count === 3) {
                    clearInterval(interval);
                    continue_var.style.display = `block`;
                }
            }, 500)

        }
    }, 2500)
}
