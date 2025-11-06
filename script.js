// Split text into spans for character-by-character animation
function revealToSpan() {
  document.querySelectorAll(".reveal").forEach(function (elem) {
    // Check if it's the main heading
    if (elem.classList.contains('main-heading')) {
      // Split by words for main heading
      const words = elem.textContent.trim().split(' ');
      elem.innerHTML = '';
      
      words.forEach((word, index) => {
        const parent = document.createElement("span");
        const child = document.createElement("span");
        
        parent.classList.add("parent");
        child.classList.add("child");
        child.textContent = word;
        
        parent.appendChild(child);
        elem.appendChild(parent);
        
        // Add space between words (except last word)
        if (index < words.length - 1) {
          elem.appendChild(document.createTextNode(' '));
        }
      });
    } else {
      // Regular reveal animation for other elements
      var parent = document.createElement("span");
      var child = document.createElement("span");

      parent.classList.add("parent");
      child.classList.add("child");

      child.innerHTML = elem.innerHTML;
      parent.appendChild(child);

      elem.innerHTML = "";
      elem.appendChild(parent);
    }
  });
}

// Split the loader heading into individual characters
function splitMainHeading() {
  const heading = document.querySelector("#loader h1");
  if (!heading) return;
  
  const text = heading.textContent;
  heading.innerHTML = "";
  
  text.split("").forEach(char => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    span.style.display = "inline-block";
    heading.appendChild(span);
  });
}

// Initialize the page
function init() {
  revealToSpan();
  splitMainHeading();
  
  // Set initial states
  gsap.set("#nav a", { y: "-100%", opacity: 0 });
  gsap.set("#home .parent .child", { y: "120%", opacity: 0 });
}

// Homepage animation after loader
function animateHomepage() {
  const tl = gsap.timeline();
  
  tl.to("#nav a", {
    y: 0,
    opacity: 1,
    stagger: 0.08,
    duration: 1,
    ease: "power3.out"
  })
  // Animate main heading words with special effects
  .to(".main-heading .parent .child", {
    y: 0,
    opacity: 1,
    rotationX: 0,
    duration: 1.2,
    stagger: 0.15,
    ease: "back.out(1.5)"
  }, "-=0.5")
  // Animate other text elements
  .to("#home #text .parent .child", {
    y: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.08,
    ease: "power4.out"
  }, "-=0.6");
}

// Main loader animation
init();

const mainTimeline = gsap.timeline();

mainTimeline
  // Animate loader heading characters with wave effect
  .from("#loader h1 span", {
    opacity: 0,
    y: 100,
    rotationX: -90,
    stagger: 0.03,
    duration: 1,
    ease: "back.out(1.7)"
  })
  // Pulse effect on the heading
  .to("#loader h1", {
    scale: 1.05,
    duration: 0.3,
    ease: "power2.inOut",
    yoyo: true,
    repeat: 1
  }, "-=0.3")
  // Fade out top elements
  .to("#loader #toph .parent .child", {
    y: "-100%",
    duration: 0.8,
    stagger: 0.1,
    ease: "power3.in"
  }, "+=0.5")
  // Fade out main heading
  .to("#loader h1 span", {
    opacity: 0,
    y: -50,
    stagger: 0.02,
    duration: 0.6,
    ease: "power3.in"
  }, "-=0.4")
  // Collapse loader with smooth ease
  .to("#loader", {
    height: 0,
    duration: 1.2,
    ease: "power4.inOut"
  })
  // Green screen transition - down
  .to("#green", {
    height: "100vh",
    top: 0,
    duration: 0.8,
    delay: -0.8,
    ease: "power3.inOut"
  })
  // Green screen transition - up
  .to("#green", {
    height: "0vh",
    top: 0,
    duration: 0.8,
    ease: "power3.inOut",
    onComplete: animateHomepage
  });

// Contact Form Handler
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value
  };
  
  console.log('Form submitted:', formData);
  
  // Show success message
  document.getElementById('successMessage').style.display = 'block';
  
  // Reset form
  this.reset();
  
  // Hide success message after 5 seconds
  setTimeout(() => {
    document.getElementById('successMessage').style.display = 'none';
  }, 5000);
});