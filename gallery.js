// The gallery's pictures, in order. Used by the lookbook page (lookbook.html) and the photo page (photo.html).
//
// To add a picture, put the file in an "images" folder and fill in its entry:
//   { src: "images/jacket.jpg", title: "Jacket", description: "One or two lines shown under the photo." }
// Entries with src: "" show as grey boxes. Add or remove entries freely.
const GALLERY = [
    { src: "images/nmbr-tees-black-blue.jpg", title: "000 001", description: "Constrast stiched, drop-shoulder cropped" },
    { src: "images/nmbr-hoodie-navy.jpg", title: "000 002", description: "700 GSM double panelled hoodie, with airism-esque layer for cooling. Yeezy inspired." },
    { src: "images/nmbr-knit-sweaters.jpg", title: "000 003", description: "Knit Polo. 63% cashmere blend, boxy-cropped siloutte. Issues with sample - archived" },    
    { src: "", title: "000 004", description: "In works." },
    { src: "", title: "000 005", description: "In works" },
    { src: "", title: "000 006", description: "Soon." },
    { src: "", title: "000 007", description: "Soon." },
    { src: "", title: "000 008", description: "Soon." },
    { src: "", title: "000 009", description: "Soon." },
    { src: "", title: "000 010", description: "Soon." },
    { src: "", title: "000 011", description: "Soon." },
    { src: "", title: "000 012", description: "Soon." },
    { src: "", title: "000 013", description: "Soon." },
    { src: "", title: "000 014", description: "Soon." },
    { src: "", title: "000 015", description: "Soon." },
    { src: "", title: "000 016", description: "Soon." },
];

// grey shades for entries without a picture yet
const PLACEHOLDER_SHADES = ["#d9d9d9", "#c4c4c4", "#e6e6e6", "#b3b3b3", "#cfcfcf", "#a6a6a6", "#bdbdbd", "#dedede"];

// builds the picture (or grey stand-in) for one entry
function galleryMedia(item, i) {
    if (item.src) {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.title;
        return img;
    }
    const box = document.createElement("div");
    box.className = "placeholder";
    box.style.background = PLACEHOLDER_SHADES[i % PLACEHOLDER_SHADES.length];
    return box;
}
