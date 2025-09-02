/**
 * TWINS TOWING LLC - Enhanced Animations
 * Archivo JavaScript adicional para animaciones interactivas avanzadas
 * Requiere GSAP (ya cargado en el HTML principal)
 */

// Importar GSAP y ScrollTrigger
const { gsap, ScrollTrigger } = window

// Verificar que GSAP esté disponible
if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
  console.error("GSAP o ScrollTrigger no están cargados. Este archivo requiere GSAP y ScrollTrigger para funcionar.")
}

// Configuración global para animaciones mejoradas
const EnhancedAnimations = {
  // Configuración
  config: {
    duration: {
      fast: 0.3,
      normal: 0.6,
      slow: 1.2,
    },
    easing: {
      bounce: "back.out(1.7)",
      smooth: "power2.out",
      elastic: "elastic.out(1, 0.3)",
    },
  },

  // Inicializar todas las animaciones mejoradas
  init() {
    this.initParticleSystem()
    this.initAdvancedHoverEffects()
    this.initTextAnimations()
    this.initScrollAnimations()
    this.initInteractiveElements()
    this.initBackgroundAnimations()
    this.initLoadingAnimations()
    console.log("🎨 Enhanced Animations initialized for TWINS TOWING LLC")
  },

  // Sistema de partículas flotantes
  initParticleSystem() {
    // Crear partículas en el hero
    const heroSection = document.querySelector(".hero-carousel")
    if (heroSection) {
      this.createFloatingParticles(heroSection, 15)
    }

    // Crear partículas en secciones específicas
    const ctaSection = document.querySelector(".cta")
    if (ctaSection) {
      this.createFloatingParticles(ctaSection, 8)
    }
  },

  // Crear partículas flotantes
  createFloatingParticles(container, count) {
    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div")
      particle.className = "floating-particle"
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 6 + 2}px;
        height: ${Math.random() * 6 + 2}px;
        background: ${Math.random() > 0.5 ? "#FF8C00" : "#0056B3"};
        border-radius: 50%;
        opacity: ${Math.random() * 0.6 + 0.2};
        pointer-events: none;
        z-index: 1;
      `

      container.appendChild(particle)

      // Posición inicial aleatoria
      gsap.set(particle, {
        x: Math.random() * container.offsetWidth,
        y: Math.random() * container.offsetHeight,
        scale: Math.random() * 0.5 + 0.5,
      })

      // Animación continua
      gsap.to(particle, {
        x: `+=${Math.random() * 200 - 100}`,
        y: `+=${Math.random() * 200 - 100}`,
        rotation: 360,
        duration: Math.random() * 10 + 10,
        ease: "none",
        repeat: -1,
        yoyo: true,
      })

      // Efecto de parpadeo
      gsap.to(particle, {
        opacity: Math.random() * 0.8 + 0.2,
        duration: Math.random() * 3 + 2,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
      })
    }
  },

  // Efectos de hover avanzados
  initAdvancedHoverEffects() {
    // Efecto magnético para botones
    gsap.utils.toArray(".btn, .floating-btn").forEach((btn) => {
      btn.addEventListener("mouseenter", (e) => {
        gsap.to(btn, {
          duration: 0.3,
          scale: 1.05,
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
          ease: this.config.easing.bounce,
        })
      })

      btn.addEventListener("mouseleave", (e) => {
        gsap.to(btn, {
          duration: 0.3,
          scale: 1,
          boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
          ease: this.config.easing.smooth,
        })
      })

      // Efecto de seguimiento del mouse
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect()
        const x = e.clientX - rect.left - rect.width / 2
        const y = e.clientY - rect.top - rect.height / 2

        gsap.to(btn, {
          duration: 0.3,
          x: x * 0.1,
          y: y * 0.1,
          ease: this.config.easing.smooth,
        })
      })
    })

    // Efecto de brillo en tarjetas
    gsap.utils.toArray(".service-card, .testimonial-card").forEach((card) => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          duration: 0.4,
          y: -10,
          rotationY: 5,
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
          ease: this.config.easing.bounce,
        })
      })

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          duration: 0.4,
          y: 0,
          rotationY: 0,
          boxShadow: "0 10px 20px rgba(0, 0, 0, 0.1)",
          ease: this.config.easing.smooth,
        })
      })
    })
  },

  // Animaciones de texto avanzadas
  initTextAnimations() {
    // Efecto de escritura para títulos principales
    gsap.utils.toArray(".hero-title").forEach((title) => {
      const lines = title.querySelectorAll(".title-line")
      lines.forEach((line, index) => {
        const text = line.textContent
        line.innerHTML = text
          .split("")
          .map((char) => `<span style="display: inline-block; opacity: 0;">${char === " " ? "&nbsp;" : char}</span>`)
          .join("")

        gsap.to(line.querySelectorAll("span"), {
          opacity: 1,
          y: 0,
          duration: 0.05,
          stagger: 0.03,
          delay: index * 0.5,
          ease: this.config.easing.smooth,
        })
      })
    })

    // Efecto de revelado para subtítulos
    gsap.utils.toArray(".section-subtitle").forEach((subtitle) => {
      gsap.fromTo(
        subtitle,
        {
          clipPath: "inset(0 100% 0 0)",
          opacity: 0,
        },
        {
          clipPath: "inset(0 0% 0 0)",
          opacity: 1,
          duration: 1,
          ease: this.config.easing.smooth,
          scrollTrigger: {
            trigger: subtitle,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })
  },

  // Animaciones de scroll mejoradas
  initScrollAnimations() {
    // Efecto de parallax mejorado para imágenes
    gsap.utils.toArray(".about-img-main img, .service-image img").forEach((img) => {
      gsap.to(img, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: img.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })
    })

    // Animación de números contadores mejorada
    gsap.utils.toArray(".counter").forEach((counter) => {
      const target = Number.parseInt(counter.dataset.target)

      ScrollTrigger.create({
        trigger: counter,
        start: "top 80%",
        onEnter: () => {
          gsap.fromTo(
            counter,
            { textContent: 0 },
            {
              textContent: target,
              duration: 2,
              ease: "power2.out",
              snap: { textContent: 1 },
              onUpdate: () => {
                counter.textContent = Math.ceil(counter.textContent)
              },
            },
          )
        },
      })
    })

    // Efecto de ondas en scroll
    this.createScrollWaves()
  },

  // Crear efecto de ondas en scroll
  createScrollWaves() {
    const waves = document.createElement("div")
    waves.className = "scroll-waves"
    waves.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    `

    for (let i = 0; i < 3; i++) {
      const wave = document.createElement("div")
      wave.style.cssText = `
        position: absolute;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(255, 140, 0, 0.03) 0%, transparent 70%);
        border-radius: 50%;
        transform: translate(-50%, -50%);
      `
      waves.appendChild(wave)

      gsap.set(wave, {
        x: "50%",
        y: "50%",
        scale: 0,
      })
    }

    document.body.appendChild(waves)

    // Animar ondas en scroll
    ScrollTrigger.create({
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress
        waves.children[0].style.transform = `translate(-50%, -50%) scale(${progress * 2})`
        waves.children[1].style.transform = `translate(-50%, -50%) scale(${progress * 1.5}) rotate(${progress * 180}deg)`
        waves.children[2].style.transform = `translate(-50%, -50%) scale(${progress * 1}) rotate(${-progress * 90}deg)`
      },
    })
  },

  // Elementos interactivos
  initInteractiveElements() {
    // Efecto de cursor personalizado
    this.createCustomCursor()

    // Animación de formularios
    this.animateFormElements()

    // Efecto de clic en botones
    this.addClickEffects()
  },

  // Cursor personalizado
  createCustomCursor() {
    const cursor = document.createElement("div")
    cursor.className = "custom-cursor"
    cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: rgba(255, 140, 0, 0.8);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      mix-blend-mode: difference;
      transition: transform 0.1s ease;
    `
    document.body.appendChild(cursor)

    document.addEventListener("mousemove", (e) => {
      gsap.to(cursor, {
        x: e.clientX - 10,
        y: e.clientY - 10,
        duration: 0.1,
      })
    })

    // Cambiar tamaño en hover de elementos interactivos
    document.querySelectorAll("a, button, .btn").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(cursor, { scale: 2, duration: 0.2 })
      })
      el.addEventListener("mouseleave", () => {
        gsap.to(cursor, { scale: 1, duration: 0.2 })
      })
    })
  },

  // Animar elementos de formulario
  animateFormElements() {
    gsap.utils.toArray(".form-group input, .form-group textarea, .form-group select").forEach((input) => {
      input.addEventListener("focus", () => {
        gsap.to(input, {
          scale: 1.02,
          boxShadow: "0 0 20px rgba(255, 140, 0, 0.3)",
          duration: 0.3,
          ease: this.config.easing.smooth,
        })
      })

      input.addEventListener("blur", () => {
        gsap.to(input, {
          scale: 1,
          boxShadow: "0 0 0px rgba(255, 140, 0, 0)",
          duration: 0.3,
          ease: this.config.easing.smooth,
        })
      })
    })
  },

  // Efectos de clic
  addClickEffects() {
    gsap.utils.toArray(".btn, button").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const ripple = document.createElement("span")
        ripple.style.cssText = `
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.6);
          transform: scale(0);
          animation: ripple 0.6s linear;
          pointer-events: none;
        `

        const rect = btn.getBoundingClientRect()
        const size = Math.max(rect.width, rect.height)
        ripple.style.width = ripple.style.height = size + "px"
        ripple.style.left = e.clientX - rect.left - size / 2 + "px"
        ripple.style.top = e.clientY - rect.top - size / 2 + "px"

        btn.style.position = "relative"
        btn.style.overflow = "hidden"
        btn.appendChild(ripple)

        setTimeout(() => {
          ripple.remove()
        }, 600)
      })
    })

    // Agregar CSS para el efecto ripple
    const style = document.createElement("style")
    style.textContent = `
      @keyframes ripple {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)
  },

  // Animaciones de fondo
  initBackgroundAnimations() {
    // Gradiente animado para el hero
    const heroGradient = document.querySelector(".hero-gradient")
    if (heroGradient) {
      gsap.to(heroGradient, {
        background: "linear-gradient(135deg, rgba(0, 86, 179, 0.8) 0%, rgba(255, 140, 0, 0.6) 100%)",
        duration: 4,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
      })
    }

    // Formas geométricas animadas
    this.createAnimatedShapes()
  },

  // Crear formas geométricas animadas
  createAnimatedShapes() {
    const sections = document.querySelectorAll(".about, .services, .testimonials")

    sections.forEach((section) => {
      for (let i = 0; i < 3; i++) {
        const shape = document.createElement("div")
        shape.style.cssText = `
          position: absolute;
          width: ${Math.random() * 100 + 50}px;
          height: ${Math.random() * 100 + 50}px;
          background: ${Math.random() > 0.5 ? "rgba(255, 140, 0, 0.1)" : "rgba(0, 86, 179, 0.1)"};
          border-radius: ${Math.random() > 0.5 ? "50%" : "10px"};
          top: ${Math.random() * 100}%;
          left: ${Math.random() * 100}%;
          pointer-events: none;
          z-index: 0;
        `

        section.style.position = "relative"
        section.appendChild(shape)

        gsap.to(shape, {
          rotation: 360,
          x: Math.random() * 100 - 50,
          y: Math.random() * 100 - 50,
          duration: Math.random() * 20 + 10,
          ease: "none",
          repeat: -1,
          yoyo: true,
        })
      }
    })
  },

  // Animaciones de carga
  initLoadingAnimations() {
    // Animación de entrada para elementos cuando se cargan
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target

            // Aplicar animación basada en la clase
            if (element.classList.contains("animate-on-scroll")) {
              gsap.fromTo(
                element,
                {
                  opacity: 0,
                  y: 50,
                  scale: 0.8,
                },
                {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.8,
                  ease: this.config.easing.bounce,
                },
              )
            }

            observer.unobserve(element)
          }
        })
      },
      { threshold: 0.1 },
    )

    // Observar elementos con la clase animate-on-scroll
    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el)
    })
  },
}

// CSS adicional para efectos especiales
const additionalStyles = `
  .floating-particle {
    will-change: transform, opacity;
  }
  
  .custom-cursor {
    will-change: transform;
  }
  
  .scroll-waves {
    will-change: transform;
  }
  
  /* Optimizaciones de rendimiento */
  .service-card,
  .testimonial-card,
  .btn,
  .floating-btn {
    will-change: transform, box-shadow;
  }
`

// Agregar estilos adicionales
const styleSheet = document.createElement("style")
styleSheet.textContent = additionalStyles
document.head.appendChild(styleSheet)

// Inicializar cuando el DOM esté listo
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    // Esperar un poco para que GSAP se inicialice completamente
    setTimeout(() => {
      EnhancedAnimations.init()
    }, 500)
  })
} else {
  setTimeout(() => {
    EnhancedAnimations.init()
  }, 500)
}

// Exportar para uso global
window.EnhancedAnimations = EnhancedAnimations
