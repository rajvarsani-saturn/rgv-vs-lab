// Color palettes
const palettes = {
  vibgyor: [
    { name: "Violet", rgb: [148, 0, 211] },
    { name: "Indigo", rgb: [75, 0, 130] },
    { name: "Blue", rgb: [0, 0, 255] },
    { name: "Green", rgb: [0, 255, 0] },
    { name: "Yellow", rgb: [255, 255, 0] },
    { name: "Orange", rgb: [255, 165, 0] },
    { name: "Red", rgb: [255, 0, 0] },
  ],
  saturn: [
    { name: "Voyager Primary", rgb: [88, 27, 233] }, // #581be9
    { name: "Voyager Secondary", rgb: [188, 164, 246] }, // #bca4f6
    { name: "Hubble Primary", rgb: [2, 2, 213] }, // #0202d5
    { name: "Hubble Secondary", rgb: [243, 243, 255] }, // #f3f3ff
    { name: "Cassini Primary", rgb: [255, 206, 70] }, // #ffce46
    { name: "Cassini Secondary", rgb: [255, 235, 181] }, // #ffebb5
    { name: "Success", rgb: [76, 175, 80] }, // #4caf50
    { name: "Warning", rgb: [244, 67, 54] }, // #f44336
    { name: "Error", rgb: [255, 160, 0] }, // #ffa000
    { name: "Neutral", rgb: [25, 118, 210] }, // #1976d2
  ],
  grayscale: [
    { name: "0%", rgb: [255, 255, 255] }, // 0% (White)
    { name: "5%", rgb: [242, 242, 242] }, // 5%
    { name: "10%", rgb: [230, 230, 230] }, // 10%
    { name: "15%", rgb: [217, 217, 217] }, // 15%
    { name: "20%", rgb: [204, 204, 204] }, // 20%
    { name: "25%", rgb: [191, 191, 191] }, // 25%
    { name: "30%", rgb: [179, 179, 179] }, // 30%
    { name: "35%", rgb: [166, 166, 166] }, // 35%
    { name: "40%", rgb: [153, 153, 153] }, // 40%
    { name: "45%", rgb: [140, 140, 140] }, // 45%
    { name: "50%", rgb: [128, 128, 128] }, // 50%
    { name: "55%", rgb: [115, 115, 115] }, // 55%
    { name: "60%", rgb: [102, 102, 102] }, // 60%
    { name: "65%", rgb: [89, 89, 89] }, // 65%
    { name: "70%", rgb: [77, 77, 77] }, // 70%
    { name: "75%", rgb: [64, 64, 64] }, // 75%
    { name: "80%", rgb: [51, 51, 51] }, // 80%
    { name: "85%", rgb: [38, 38, 38] }, // 85%
    { name: "90%", rgb: [26, 26, 26] }, // 90%
    { name: "95%", rgb: [13, 13, 13] }, // 95%
    { name: "100%", rgb: [0, 0, 0] }, // 100% (Black)
  ],
};

let currentPalette = "vibgyor";
let selectedColor = null;

// RGB to XYZ conversion
function rgbToXyz(r, g, b) {
  // Normalize RGB values
  r = r / 255;
  g = g / 255;
  b = b / 255;

  // Apply gamma correction
  r = r > 0.04045 ? Math.pow((r + 0.055) / 1.055, 2.4) : r / 12.92;
  g = g > 0.04045 ? Math.pow((g + 0.055) / 1.055, 2.4) : g / 12.92;
  b = b > 0.04045 ? Math.pow((b + 0.055) / 1.055, 2.4) : b / 12.92;

  // Convert to XYZ using sRGB matrix
  const x = r * 0.4124564 + g * 0.3575761 + b * 0.1804375;
  const y = r * 0.2126729 + g * 0.7151522 + b * 0.072175;
  const z = r * 0.0193339 + g * 0.119192 + b * 0.9503041;

  return [x * 100, y * 100, z * 100];
}

// XYZ to LAB conversion
function xyzToLab(x, y, z) {
  // Reference white D65
  const xn = 95.047;
  const yn = 100.0;
  const zn = 108.883;

  x = x / xn;
  y = y / yn;
  z = z / zn;

  const fx = x > 0.008856 ? Math.pow(x, 1 / 3) : 7.787 * x + 16 / 116;
  const fy = y > 0.008856 ? Math.pow(y, 1 / 3) : 7.787 * y + 16 / 116;
  const fz = z > 0.008856 ? Math.pow(z, 1 / 3) : 7.787 * z + 16 / 116;

  const l = 116 * fy - 16;
  const a = 500 * (fx - fy);
  const b = 200 * (fy - fz);

  return [l, a, b];
}

// RGB to LAB conversion
function rgbToLab(r, g, b) {
  const [x, y, z] = rgbToXyz(r, g, b);
  return xyzToLab(x, y, z);
}

// Convert RGB to hex
function rgbToHex(r, g, b) {
  return (
    "#" +
    [r, g, b]
      .map((x) => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
      })
      .join("")
  );
}

// Create color item element
function createColorItem(color, isLab = false) {
  const div = document.createElement("div");
  div.className = "color-item fade-in";

  const [r, g, b] = color.rgb;
  const hex = rgbToHex(r, g, b);
  div.style.backgroundColor = hex;

  const label = document.createElement("div");
  label.className = "color-label";

  if (isLab) {
    const [l, a, b_value] = rgbToLab(r, g, b);
    label.textContent = `L:${l.toFixed(0)} a:${a.toFixed(
      0
    )} b:${b_value.toFixed(0)}`;
  } else {
    label.textContent = color.name;
  }

  div.appendChild(label);

  div.addEventListener("click", () => {
    document.querySelectorAll(".color-item").forEach((item) => {
      item.classList.remove("selected");
    });
    div.classList.add("selected");
    showColorDetails(color);
  });

  return div;
}

// Show detailed color information
function showColorDetails(color) {
  const [r, g, b] = color.rgb;
  const [l, a, b_value] = rgbToLab(r, g, b);
  const hex = rgbToHex(r, g, b);

  const detailsContent = document.querySelector(".details-content");
  detailsContent.innerHTML = `
        <div class="detail-card">
            <div class="color-preview" style="background-color: ${hex}"></div>
            <h4>Color Name</h4>
            <div class="value">${color.name}</div>
        </div>
        <div class="detail-card">
            <h4>RGB Values</h4>
            <div class="value">R: ${r}, G: ${g}, B: ${b}</div>
            <div style="color: #666; font-size: 0.9em; margin-top: 5px">${hex}</div>
        </div>
        <div class="detail-card">
            <h4>LAB Values</h4>
            <div class="value">L*: ${l.toFixed(2)}</div>
            <div class="value">a*: ${a.toFixed(2)}</div>
            <div class="value">b*: ${b_value.toFixed(2)}</div>
        </div>
        <div class="detail-card">
            <h4>Perceptual Properties</h4>
            <div style="color: #666; font-size: 0.9em">
                Lightness: ${l.toFixed(0)}%<br>
                ${a > 0 ? "More Red" : "More Green"}: ${Math.abs(a).toFixed(
    0
  )}<br>
                ${b_value > 0 ? "More Yellow" : "More Blue"}: ${Math.abs(
    b_value
  ).toFixed(0)}
            </div>
        </div>
    `;

  selectedColor = { rgb: [r, g, b], lab: [l, a, b_value], name: color.name };
  updateVisualization();
}

// Update color grids
function updateColorGrids() {
  const rgbGrid = document.getElementById("rgb-grid");
  const labGrid = document.getElementById("lab-grid");

  rgbGrid.innerHTML = "";
  labGrid.innerHTML = "";

  const colors = palettes[currentPalette];

  // Use the same order for both grids - no sorting
  colors.forEach((color) => {
    rgbGrid.appendChild(createColorItem(color, false));
  });

  colors.forEach((color) => {
    labGrid.appendChild(createColorItem(color, true));
  });
}

// Draw visualization
function updateVisualization() {
  const rgbCanvas = document.getElementById("rgb-viz");
  const labCanvas = document.getElementById("lab-viz");
  const rgbCtx = rgbCanvas.getContext("2d");
  const labCtx = labCanvas.getContext("2d");

  // Clear canvases
  rgbCtx.clearRect(0, 0, rgbCanvas.width, rgbCanvas.height);
  labCtx.clearRect(0, 0, labCanvas.width, labCanvas.height);

  const colors = palettes[currentPalette];

  // Draw RGB visualization (3D projection to 2D)
  rgbCtx.fillStyle = "#333";
  rgbCtx.font = "14px Manrope, sans-serif";
  rgbCtx.fillText("RGB Color Distribution", 10, 20);

  colors.forEach((color, i) => {
    const [r, g, b] = color.rgb;
    const x = (r / 255) * 300 + 50;
    const y = 280 - (g / 255) * 200;
    const size = 5 + (b / 255) * 10;

    rgbCtx.fillStyle = rgbToHex(r, g, b);
    rgbCtx.beginPath();
    rgbCtx.arc(x, y, size, 0, 2 * Math.PI);
    rgbCtx.fill();
    rgbCtx.strokeStyle = "#333";
    rgbCtx.lineWidth = 1;
    rgbCtx.stroke();
  });

  // Draw axes labels
  rgbCtx.fillStyle = "#666";
  rgbCtx.font = "12px Manrope, sans-serif";
  rgbCtx.fillText("Red →", 350, 290);
  rgbCtx.fillText("Green ↑", 10, 80);
  rgbCtx.fillText("(Blue = size)", 10, 290);

  // Draw LAB visualization
  labCtx.fillStyle = "#333";
  labCtx.font = "14px Manrope, sans-serif";
  labCtx.fillText("LAB Color Distribution", 10, 20);

  colors.forEach((color, i) => {
    const [r, g, b] = color.rgb;
    const [l, a, b_value] = rgbToLab(r, g, b);

    // Map LAB to canvas coordinates
    const x = 200 + a * 2; // a* axis (green-red)
    const y = 150 - b_value; // b* axis (blue-yellow)
    const brightness = l / 100;

    labCtx.fillStyle = rgbToHex(r, g, b);
    labCtx.globalAlpha = 0.3 + brightness * 0.7;
    labCtx.beginPath();
    labCtx.arc(x, y, 8, 0, 2 * Math.PI);
    labCtx.fill();
    labCtx.globalAlpha = 1;
    labCtx.strokeStyle = "#333";
    labCtx.lineWidth = 1;
    labCtx.stroke();
  });

  // Draw axes
  labCtx.strokeStyle = "#999";
  labCtx.beginPath();
  labCtx.moveTo(50, 150);
  labCtx.lineTo(350, 150);
  labCtx.moveTo(200, 50);
  labCtx.lineTo(200, 250);
  labCtx.stroke();

  // Draw axes labels
  labCtx.fillStyle = "#666";
  labCtx.font = "12px Manrope, sans-serif";
  labCtx.fillText("← Green", 50, 145);
  labCtx.fillText("Red →", 320, 145);
  labCtx.fillText("Yellow ↑", 205, 65);
  labCtx.fillText("Blue ↓", 205, 245);

  // Highlight selected color if any
  if (selectedColor) {
    const [r, g, b] = selectedColor.rgb;
    const [l, a, b_value] = selectedColor.lab;

    // Highlight in RGB
    const rgbX = (r / 255) * 300 + 50;
    const rgbY = 280 - (g / 255) * 200;
    rgbCtx.strokeStyle = "#f39c12";
    rgbCtx.lineWidth = 3;
    rgbCtx.beginPath();
    rgbCtx.arc(rgbX, rgbY, 15, 0, 2 * Math.PI);
    rgbCtx.stroke();

    // Highlight in LAB
    const labX = 200 + a * 2;
    const labY = 150 - b_value;
    labCtx.strokeStyle = "#f39c12";
    labCtx.lineWidth = 3;
    labCtx.beginPath();
    labCtx.arc(labX, labY, 12, 0, 2 * Math.PI);
    labCtx.stroke();
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  // Set up palette buttons
  document.querySelectorAll(".palette-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".palette-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentPalette = btn.dataset.palette;
      selectedColor = null;
      updateColorGrids();
      updateVisualization();

      // Reset details
      document.querySelector(".details-content").innerHTML =
        "<p>Click on any color to see detailed RGB and LAB values</p>";
    });
  });

  // Initial load
  updateColorGrids();
  updateVisualization();
});
