const cursorElement = document.getElementById("blinking-cursor");
const catElement = document.getElementById("cat-img");

// console.log(cursorElement);
// console.log(catElement);

function blinkCursor() {
    if(cursorElement.innerText == "> █") {
        cursorElement.innerText = ">  ";
    }else {
        cursorElement.innerText = "> █";
    }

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

    console.log(catElement.src);

    setTimeout(
        () => {
            requestAnimationFrame(updateCat);
        }, 1000
    );
}

requestAnimationFrame(blinkCursor);
requestAnimationFrame(updateCat);