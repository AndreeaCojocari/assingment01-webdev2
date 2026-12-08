function setupImageRollover() {
  /*
  document.querySelectorAll(".gallery-item").forEach(img => {
    img.classList.add("rollover");
  });
  */
}

function setupNavGlow() {
  document.querySelectorAll(".navbar a").forEach(link => {
    link.style.transition = "color 0.3s ease, border-bottom 0.3s ease";
  });
}

function animateHeadings() {
  document.querySelectorAll("h1, h2").forEach((el, i) => {
    el.style.animation = `fadeSlideUp 0.8s ease-out ${i * 0.15}s both`;
  });
}

function showWelcomeBanner() {
  const banner = document.createElement("div");
  banner.id = "welcomeBanner";
  banner.textContent = "🎧 Welcome to my Listening Log!";
  banner.style.cssText = `
    position: fixed; top: 70px; left: 50%; transform: translateX(-50%);
    background: #e91e8c; color: #fff; padding: 0.75rem 1.5rem;
    border-radius: 8px; font-weight: 700; z-index: 999;
    box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    opacity: 1; transition: opacity 0.5s ease;
  `;
  document.body.appendChild(banner);

  setTimeout(() => { banner.style.opacity = "0"; }, 4000); 
  setTimeout(() => { banner.remove(); }, 4500); 
}

function setupLightGallery() {
  if (typeof lightGallery === "undefined") {
    console.log("LightGallery not loaded yet.");
    return;
  }
  const gallery = document.getElementById("lightgallery");
  if (gallery) {
    lightGallery(gallery, {
      selector: "a",
      download: false,
      speed: 400
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupImageRollover();
  showWelcomeBanner();
  setupNavGlow();
  animateHeadings();
  setupLightGallery();
});