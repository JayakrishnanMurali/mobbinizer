function initializeMobbinizer() {
  console.log("[Mobbinizer] Initializing...");
  bypassBlurredImages();

  const observer = new MutationObserver((mutations) => {
    bypassBlurredImages();
    removeSubscriptionBanner();
  });

  if (document.body) {
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeMobbinizer);
} else {
  initializeMobbinizer();
}

function bypassBlurredImages() {
  const divs = document.querySelectorAll("div.after\\:shadow-image-inset");

  console.log("[Mobbinizer] Found", divs.length, "divs to bypass");

  divs.forEach((el) => {
    el.classList.remove(...Array.from(el.classList));
    console.log("[Mobbinizer] Removed", el.classList, "classes from", el);

    const img = el.querySelector("img");
    console.log("[Mobbinizer] Found", img, "img to bypass");
    if (img) {
      img.src = img.src.split("?")[0];
      console.log("[Mobbinizer] Bypassed", img.src);
    }
  });
}

function removeSubscriptionBanner() {
  const subscriptionBanner = document.querySelector("div.backdrop-blur-md");
  if (subscriptionBanner) {
    subscriptionBanner.remove();
    console.log("[Mobbinizer] Removed subscription banner");
  }
}
