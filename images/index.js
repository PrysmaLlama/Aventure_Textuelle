const background_img = document.getElementById("background");
const return_a = document.getElementById("return_a");
const continueText = document.getElementById("continueText");

const frames = [
    "images/scene_1/s1_return_1.jpg",
    "images/scene_1/s1_return_2.jpg",
    "images/scene_1/s1_return_3.jpg",
    "images/scene_1/s1_return_4.jpg",
    "images/scene_1/s1_return_5.jpg",
];

// Preload frames
frames.forEach(src => {
  const img = new Image();
  img.src = src;
});

return_a.addEventListener("click", (e) => {
    e.preventDefault();

    continueText.style.display = "none";
    continueText.style.zIndex = "1001";
    continueText.style.pointerEvents = "auto";

    background_img.style.zIndex = "999";
    
    let i = 0;
    let interval = setInterval(() => {
        background_img.style.backgroundImage = `url(${frames[i]})`;
        i++;

        // last fram reached
        if (i >= frames.length) {
            clearInterval(interval);

            // set timer before continueText to appear
            let count = 0;
            let pauseInterval = setInterval(() => {

                if (count === 2) {
                    clearInterval(pauseInterval);
                    
                    // continueText
                    continueText.style.display = "block";
                    continueText.addEventListener("click", () => {
                        background_img.style.zIndex = "0";
                        window.location.href = return_a.href;
                    }); 

                }

                ++count;

            }, 250);



        }
    
    }, 1000);
});