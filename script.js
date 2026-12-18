// ANIMATIONS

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


// MOBILE NAV DROPDOWN
const wLink = document.getElementById("w");
const nLink = document.getElementById("n");
const rLink = document.getElementById("r");
const wDropLink = document.getElementById("w-drop");
const nDropLink = document.getElementById("n-drop");
const rDropLink = document.getElementById("r-drop");
var wShown = false;
var nShown = false;
var rShown = false;

// "w" opens "work" dropdown for the first click THEN works as a link
wLink.addEventListener('click', (event) => {
    if (!wShown) {
        event.preventDefault(); // stop da link
        
        // close any other drops
        nDropLink.style.display = "none";
        nShown = false;
        rDropLink.style.display = "none";
        rShown = false;

        // open this drop
        wDropLink.style.display = "block";
        wShown = true;
    }
});

// "n" opens "notes" dropdown for the first click THEN works as a link
nLink.addEventListener('click', (event) => {
    if (!nShown) {
        event.preventDefault(); // stop da link
        
        // close any other drops
        wDropLink.style.display = "none";
        wShown = false;
        rDropLink.style.display = "none";
        rShown = false;

        // open this drop
        nDropLink.style.display = "block";
        nShown = true;
    }
});

// "r" opens "resume" dropdown for the first click THEN works as a link
rLink.addEventListener('click', (event) => {
    if (!rShown) {
        event.preventDefault(); // stop da link
        
        // close any other drops
        nDropLink.style.display = "none";
        nShown = false;
        wDropLink.style.display = "none";
        wShown = false;

        // open this drop
        rDropLink.style.display = "block";
        rShown = true;
    }
});


