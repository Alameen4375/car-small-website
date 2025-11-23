
setTimeout(() => {
    const screen = document.getElementById("loadScreen");
    const home = document.getElementById("homeContent");

    // Hide loader
    screen.style.opacity = "0";
    screen.style.transition = "0.5s ease";

    setTimeout(() => {
        screen.style.display = "none"; // FULL HIDE
        home.style.display = "block";
    }, 500);

}, 2000); // loading time = 2 sec (change if needed)




/* HOME BRAND DATA */
const homeBrands = [
    { name:"Porsche", logo:"images/porsxhe logo.png", image:"images/porsche1.avif", specs:["2019","160 mph","3.3L","$350,000"], code:"911" },
    { name:"Ferrari", logo:"images/ferrari logo.png", image:"images/ferrari1.png", specs:["2022","210 mph","4.0L","$420,000"], code:"F8" },
    { name:"Haas F1", logo:"images/hass logo.png", image:"images/haas1.png", specs:["2023","198 mph","3.5L","$500,000"], code:"VF-23" },
    { name:"BMW", logo:"images/bmw logo.png", image:"images/bmw1.png", specs:["2021","180 mph","3.0L","$280,000"], code:"M4" }
];

/* ELEMENTS */
let homeIndex = 0;
let homeAuto = null;

const homeImg = document.getElementById("home-car-image");
const homeBrandLogo = document.getElementById("home-brand-logo-img");
const homeWM = document.getElementById("home-watermark");
const homeYear = document.getElementById("home-year");
const homeSpeed = document.getElementById("home-speed");
const homeEngine = document.getElementById("home-engine");
const homePrice = document.getElementById("home-price");

/* LOAD HOME */
function loadHomeBrand(){
    const b = homeBrands[homeIndex];

    homeImg.src = b.image;
    homeBrandLogo.src = b.logo;
    homeWM.textContent = b.code;

    homeYear.textContent = b.specs[0];
    homeSpeed.textContent = b.specs[1];
    homeEngine.textContent = b.specs[2];
    homePrice.textContent = b.specs[3];

    document.querySelectorAll(".home-dot")
        .forEach(dot=>dot.classList.remove("active"));
    document.querySelectorAll(".home-dot")[homeIndex].classList.add("active");

    gsap.fromTo(homeImg,{y:60,opacity:0},{y:0,opacity:1,duration:1});
}

/* NEXT SLIDE */
function nextHome(){
    homeIndex = (homeIndex + 1) % homeBrands.length;
    loadHomeBrand();
}

/* AUTOPLAY */
function startAuto(){
    homeAuto = setInterval(nextHome,8000);
    document.getElementById("home-toggle-btn").textContent="⏸";
}
function stopAuto(){
    clearInterval(homeAuto);
    document.getElementById("home-toggle-btn").textContent="▶";
}

/* PLAY/PAUSE */
document.getElementById("home-toggle-btn").onclick=()=>{
    if(document.getElementById("home-toggle-btn").textContent==="⏸"){
        stopAuto();
    } else {
        startAuto();
    }
};

/* DOT CLICK */
document.querySelectorAll(".home-dot").forEach(dot=>{
    dot.onclick=()=>{
        homeIndex = Number(dot.dataset.i);
        loadHomeBrand();
    };
});

loadHomeBrand();
startAuto();



/* ================= ABOUT PAGE ================= */

const aboutSlides = [
{
    name:"Porsche",
    tag:"Porsche",
    desc:"Porsche builds luxury and performance cars with advanced technology.",
    image:"images/about porsche1.jpg",
    code:"PORSCHE",
    theme:"light"
},
{
    name:"Ferrari",
    tag:"Ferrari",
    desc:"Ferrari represents pure speed, racing heritage and powerful Italian design.",
    image:"images/aboutferrari1.jpg",
    code:"FERRARI",
    theme:"dark"
},
{
    name:"Haas F1",
    tag:"Haas F1",
    desc:"Haas F1 brings American engineering to Formula racing.",
    image:"images/about haas1.jpg",
    code:"HAAS",
    theme:"dark"
},
{
    name:"BMW",
    tag:"BMW",
    desc:"BMW combines performance with iconic German styling.",
    image:"images/about bmw1.jpg",
    code:"BMW",
    theme:"light"
}
];

let aboutIndex = 0;

/* ELEMENTS */
const wm2 = document.getElementById("about-watermark");
const tag = document.getElementById("about-brand-tag");
const title = document.getElementById("about-brand-title");
const desc = document.getElementById("about-brand-desc");
const img2 = document.getElementById("about-image");
const section = document.getElementById("about-section");

function loadAboutSlide(){
    const s = aboutSlides[aboutIndex];

    section.className = s.theme === "dark" ? "about-slide-dark" : "about-slide-light";

    wm2.textContent = s.code;
    tag.textContent = s.tag;
    title.textContent = s.name;
    desc.textContent = s.desc;
    img2.src = s.image;

    document.querySelectorAll(".about-dot")
        .forEach(dot=>dot.classList.remove("active"));
    document.querySelectorAll(".about-dot")[aboutIndex].classList.add("active");

    gsap.fromTo(img2,{opacity:0,y:40},{opacity:1,y:0,duration:1});
}

document.querySelectorAll(".about-dot").forEach(dot=>{
    dot.onclick=()=>{
        aboutIndex = Number(dot.dataset.i);
        loadAboutSlide();
    };
});

setInterval(()=>{
    aboutIndex = (aboutIndex+1) % aboutSlides.length;
    loadAboutSlide();
},7000);

loadAboutSlide();
//  card section



      // FILTER SYSTEM
      const CrdsBtns = document.querySelectorAll(".CrdsFilterBtn");
      const CrdsItems = document.querySelectorAll(".CrdsItem");

      CrdsBtns.forEach((btn) => {
        btn.onclick = () => {
          CrdsBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          let filter = btn.dataset.filter;

          CrdsItems.forEach((card) => {
            if (filter === "all") {
              card.style.display = "block";
            } else {
              card.style.display =
                card.dataset.type === filter ? "block" : "none";
            }
          });
        };
      });
 