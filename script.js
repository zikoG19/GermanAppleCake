// ===== Magical Particles =====
function createParticles() {
  const container = document.getElementById("particles")
  const particleCount = 30

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div")
    particle.className = "particle"
    particle.style.left = Math.random() * 100 + "%"
    particle.style.animationDuration = Math.random() * 6 + 6 + "s"
    particle.style.animationDelay = Math.random() * 8 + "s"
    particle.style.width = Math.random() * 4 + 4 + "px"
    particle.style.height = particle.style.width
    container.appendChild(particle)
  }
}

// ===== Smooth Scroll with Lenis-like feel =====
class SmoothScroll {
  constructor() {
    this.currentY = 0
    this.targetY = 0
    this.ease = 0.075 // Lower = smoother/heavier scroll
    this.isScrolling = false

    this.init()
  }

  init() {
    // Add wheel event for smooth scrolling
    window.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault()
        this.targetY += e.deltaY * 1.2
        this.targetY = Math.max(0, Math.min(this.targetY, document.body.scrollHeight - window.innerHeight))

        if (!this.isScrolling) {
          this.isScrolling = true
          this.animate()
        }
      },
      { passive: false },
    )

    // Touch support for mobile
    let touchStartY = 0
    window.addEventListener(
      "touchstart",
      (e) => {
        touchStartY = e.touches[0].clientY
      },
      { passive: true },
    )

    window.addEventListener(
      "touchmove",
      (e) => {
        const touchY = e.touches[0].clientY
        const deltaY = (touchStartY - touchY) * 2
        touchStartY = touchY

        this.targetY += deltaY
        this.targetY = Math.max(0, Math.min(this.targetY, document.body.scrollHeight - window.innerHeight))

        if (!this.isScrolling) {
          this.isScrolling = true
          this.animate()
        }
      },
      { passive: true },
    )

    // Sync with native scroll
    window.addEventListener("scroll", () => {
      if (!this.isScrolling) {
        this.currentY = window.scrollY
        this.targetY = window.scrollY
      }
    })
  }

  animate() {
    const diff = this.targetY - this.currentY

    if (Math.abs(diff) > 0.5) {
      this.currentY += diff * this.ease
      window.scrollTo(0, this.currentY)
      requestAnimationFrame(() => this.animate())
    } else {
      this.currentY = this.targetY
      window.scrollTo(0, this.currentY)
      this.isScrolling = false
    }
  }
}

// ===== Parallax Effect =====
function initParallax() {
  const parallaxImages = document.querySelectorAll(".section-image.parallax")

  window.addEventListener("scroll", () => {
    parallaxImages.forEach((img) => {
      const section = img.closest("section")
      const rect = section.getBoundingClientRect()
      const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)

      if (scrollProgress > 0 && scrollProgress < 1) {
        const translateY = (scrollProgress - 0.5) * 50
        const scale = 1.2 - scrollProgress * 0.1
        img.style.transform = `translateY(${translateY}px) scale(${scale})`
      }
    })
  })
}

// ===== Reveal on Scroll =====
function initReveal() {
  const reveals = document.querySelectorAll(".reveal")

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0
          setTimeout(() => {
            entry.target.classList.add("active")
          }, delay)
        }
      })
    },
    {
      threshold: 0.2,
      rootMargin: "0px 0px -50px 0px",
    },
  )

  reveals.forEach((reveal) => observer.observe(reveal))
}

// ===== Tip Modal =====
const tipDetails = {
  1: {
    title: "🍎 The Apple Secret",
    content: `The magic of a perfect Apfelkuchen lies in the balance of your apples. Here's the enchanted formula:

    • <strong>Granny Smith (40%)</strong> - Provides tartness and holds its shape beautifully
    • <strong>Honeycrisp or Gala (40%)</strong> - Adds natural sweetness and tender texture  
    • <strong>Braeburn (20%)</strong> - Contributes complex, spiced undertones

    Slice your apples uniformly thin (about 3mm) so they cook evenly. The lemon juice isn't just for flavor—it prevents browning and adds a subtle brightness that makes the cinnamon sing!`,
  },
  2: {
    title: "✨ The Storage Charm",
    content: `Keep your Apfelkuchen fresh with these preservation spells:

    • <strong>Room Temperature:</strong> Cover loosely with a clean tea towel for up to 2 days. The cake actually improves overnight as the flavors meld together!
    
    • <strong>Refrigerated:</strong> Wrap tightly in plastic and store for up to 5 days. Bring to room temperature before serving, or warm gently in a 150°C oven for 10 minutes.
    
    • <strong>Freezing:</strong> Wrap individual slices in plastic, then foil. Freeze for up to 3 months. Thaw overnight in the refrigerator.`,
  },
  3: {
    title: "🌟 The Variation Spell",
    content: `Transform your basic Apfelkuchen with these magical additions:

    • <strong>Rum Raisins:</strong> Soak 100g golden raisins in dark rum overnight. Fold into the batter before adding to the pan.
    
    • <strong>Marzipan Magic:</strong> Crumble 100g marzipan over the apples before baking for an almond-scented delight.
    
    • <strong>Streusel Topping:</strong> Mix 60g flour, 40g sugar, 40g butter into crumbs. Scatter over apples before baking.
    
    • <strong>Caramel Drizzle:</strong> After baking, drizzle with warm caramel sauce and a sprinkle of flaky sea salt.`,
  },
  4: {
    title: "👑 The Ultimate Secret",
    content: `The crown jewel of German baking secrets—the apricot glaze!

    <strong>The Glaze Recipe:</strong>
    • 200g apricot jam (preferably with real fruit pieces)
    • 2 tablespoons water
    • 1 teaspoon fresh lemon juice

    <strong>The Method:</strong>
    1. While the cake is still warm (but not hot), heat the jam with water in a small saucepan
    2. Strain through a fine sieve to remove fruit pieces
    3. Add lemon juice and stir
    4. Brush generously over the entire cake surface
    5. Allow to set for 10 minutes before serving

    This creates a gorgeous glossy finish that makes your cake look like it came straight from a Konditorei window in Munich! The glaze also seals in moisture, keeping your cake fresh longer.`,
  },
}

function showTipDetail(tipNum) {
  const modal = document.getElementById("tipModal")
  const modalBody = document.getElementById("modalBody")
  const tip = tipDetails[tipNum]

  modalBody.innerHTML = `
    <h3>${tip.title}</h3>
    <p>${tip.content.replace(/\n/g, "<br>")}</p>
  `

  modal.classList.add("active")
  document.body.style.overflow = "hidden"
}

function closeTipModal() {
  const modal = document.getElementById("tipModal")
  modal.classList.remove("active")
  document.body.style.overflow = ""
}

// Close modal on outside click
document.getElementById("tipModal")?.addEventListener("click", (e) => {
  if (e.target.id === "tipModal") {
    closeTipModal()
  }
})

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeTipModal()
  }
})

// ===== Hero Image Zoom Effect =====
function initHeroZoom() {
  const heroImage = document.querySelector(".hero-image")
  let hasScrolled = false

  window.addEventListener("scroll", () => {
    if (!hasScrolled && window.scrollY > 50) {
      hasScrolled = true
      heroImage.style.transform = "scale(1)"
    }
  })
}

// ===== Initialize Everything =====
document.addEventListener("DOMContentLoaded", () => {
  createParticles()
  new SmoothScroll()
  initParallax()
  initReveal()
  initHeroZoom()

  // Add loaded class for initial animations
  document.body.classList.add("loaded")
})

// Make functions available globally
window.showTipDetail = showTipDetail
window.closeTipModal = closeTipModal
