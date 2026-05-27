// Task-3 : Portfolio.

// Smooth scroll effect:
  // document → Refers to the whole HTML page.
  // .querySelectorAll('a[href^="#"]') → Finds all <a> (anchor) tags whose href starts with # (internal page links like #about).
  // .forEach(anchor => { ... }) → Loops through each of those links.
  // anchor => { ... } → Arrow function, meaning “for each link, run this code.”
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    // .addEventListener("click", ...) → Listens for a click on the link.
    // function(e) → Defines what happens when clicked. e is the event object.
  anchor.addEventListener("click", function(e) {

      // e.preventDefault(); → Stops the default jump behavior (so the page doesn’t instantly jump to the section).
    e.preventDefault();

      // this.getAttribute("href") → Gets the target section ID from the link (like #about).
      // document.querySelector(...) → Finds that section in the page.
      // .scrollIntoView({ behavior: "smooth" }) → Scrolls smoothly to that section instead of jumping.
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Navbar background change on scroll:
  // window → Refers to the browser window.
  // .addEventListener("scroll", ...) → Runs code whenever the user scrolls.
window.addEventListener("scroll", () => {

    // const header → Creates a constant variable named header.
    // document.querySelector("header") → Selects the <header> element in your HTML.
  const header = document.querySelector("header");

    // window.scrollY → Measures how far down the page has been scrolled (in pixels).
    // if (window.scrollY > 50) → If scrolled more than 50px…
  if (window.scrollY > 50) {

      // Make the header background fully opaque dark.
    header.style.background = "rgba(20,20,20,1)";

      // Otherwise (less than 50px scroll)…
  } else {

      //  Keep it slightly transparent.
    header.style.background = "rgba(20,20,20,0.9)";
  }

    // Ends the scroll event listener.
});
