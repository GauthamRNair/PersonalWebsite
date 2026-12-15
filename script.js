const cursorElement = document.getElementById("blinking-cursor");
const catElement = document.getElementById("cat-img");

const rootStyles = getComputedStyle(document.documentElement);
const cursorOnColor = rootStyles.getPropertyValue("--main-color").trim();
const cursorOffColor = rootStyles.getPropertyValue("--bg-color").trim();

// console.log(cursorElement);
// console.log(catElement);

function blinkCursor() {
    if(cursorElement.style.backgroundColor == cursorOnColor) {
        cursorElement.style.backgroundColor = cursorOffColor;
    }else {
        cursorElement.style.backgroundColor = cursorOnColor;
    }

    // console.log(cursorElement.style.backgroundColor);

    setTimeout(
        () => {
            requestAnimationFrame(blinkCursor);
        }, 1000
    );
}

function updateCat() {
    if(catElement.src.slice(-9) == "Icon1.png") {
        catElement.src = "Icon2.png";
    }else {
        catElement.src = "Icon1.png";
    }

    // console.log(catElement.src);

    setTimeout(
        () => {
            requestAnimationFrame(updateCat);
        }, 1000
    );
}

requestAnimationFrame(blinkCursor);
requestAnimationFrame(updateCat);