
const palette = document.getElementById("palette");
const generateBtn = document.getElementById("generateBtn");

let colors = [];
let lockedColors = [false, false, false, false, false];

function randomColor() {
    return "#" + Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")
        .toUpperCase();
}

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    return `rgb(${r}, ${g}, ${b})`;
}

function generatePalette() {
    for (let i = 0; i < 5; i++) {
        if (!lockedColors[i]) {
            colors[i] = randomColor();
        }
    }

    displayPalette();
}

function displayPalette() {
    palette.innerHTML = "";

    colors.forEach((color, index) => {
        const card = document.createElement("div");
        card.className = "color-card";

        card.innerHTML = `
            <div class="color-box" style="background: ${color}"></div>

            <div class="color-info">
                <h3>${color}</h3>
                <p>${hexToRgb(color)}</p>

                <div class="color-actions">
                    <button class="copy-hex">Copy HEX</button>
                    <button class="copy-rgb">Copy RGB</button>
                    <button class="lock-btn">
                        ${lockedColors[index] ? "Unlock" : "Lock"}
                    </button>
                </div>
            </div>
        `;

        const hexButton = card.querySelector(".copy-hex");
        const rgbButton = card.querySelector(".copy-rgb");
        const lockButton = card.querySelector(".lock-btn");

        hexButton.addEventListener("click", async () => {
            await navigator.clipboard.writeText(color);
            hexButton.textContent = "Copied!";
            setTimeout(() => {
                hexButton.textContent = "Copy HEX";
            }, 1200);
        });

        rgbButton.addEventListener("click", async () => {
            await navigator.clipboard.writeText(hexToRgb(color));
            rgbButton.textContent = "Copied!";
            setTimeout(() => {
                rgbButton.textContent = "Copy RGB";
            }, 1200);
        });

        lockButton.addEventListener("click", () => {
            lockedColors[index] = !lockedColors[index];
            displayPalette();
        });

        palette.appendChild(card);
    });
}

generateBtn.addEventListener("click", generatePalette);

document.addEventListener("keydown", (event) => {
    if (
        event.code === "Space" &&
        event.target.tagName !== "BUTTON"
    ) {
        event.preventDefault();
        generatePalette();
    }
});

generatePalette();
