const background = document.getElementById("background_temperance");
const continue_var = document.getElementById("continue_temperance");

const frames = [
    "images/scene_3/temperance/temperance_1.png",
    "images/scene_3/temperance/temperance_2.png",
    "images/scene_3/temperance/temperance_3.png",
    "images/scene_3/temperance/temperance_4.png",
    "images/scene_3/temperance/temperance_5.png"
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
