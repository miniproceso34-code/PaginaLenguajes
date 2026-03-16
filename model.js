const languages = [
  {
    id: 1,
    name: "Python",
    year: 1991,
    color: "#3776AB",
    neon: "#00d4ff",
    icon: "🐍",
    tags: ["Scripting", "AI/ML", "Backend"],
    bio: [
      "Python nació de la mente de Guido van Rossum como un lenguaje que priorizara la legibilidad del código sobre todo lo demás. Su filosofía, resumida en el 'Zen de Python', convirtió la claridad en una virtud técnica.",
      "Hoy domina el ecosistema de Inteligencia Artificial y Machine Learning gracias a librerías como TensorFlow, PyTorch y scikit-learn. Su sintaxis limpia lo hace ideal tanto para principiantes como para científicos de datos.",
      "Con más de 30 años de evolución, Python sigue siendo uno de los lenguajes más demandados del mundo, presente en web, automatización, ciencia de datos y desarrollo de sistemas."
    ]
  },
  {
    id: 2,
    name: "JavaScript",
    year: 1995,
    color: "#F7DF1E",
    neon: "#ffe000",
    icon: "⚡",
    tags: ["Frontend", "Backend", "Full-Stack"],
    bio: [
      "Creado en apenas 10 días por Brendan Eich en Netscape, JavaScript fue diseñado para dar vida a las páginas web estáticas. Nadie imaginó que ese prototipo rápido dominaría la web durante décadas.",
      "Con la llegada de Node.js en 2009, JavaScript conquistó también el backend, convirtiéndose en el único lenguaje capaz de ejecutarse en el navegador y en el servidor de forma nativa.",
      "El ecosistema de npm, con millones de paquetes, y frameworks como React, Vue y Angular lo mantienen en el centro del desarrollo moderno. Es el lenguaje más usado del mundo según Stack Overflow."
    ]
  },
  {
    id: 3,
    name: "Rust",
    year: 2010,
    color: "#CE422B",
    neon: "#ff4500",
    icon: "⚙️",
    tags: ["Systems", "WebAssembly", "Seguridad"],
    bio: [
      "Rust emergió de Mozilla Research con una promesa audaz: ofrecer el rendimiento de C++ sin sus peligros de memoria. Su sistema de ownership y borrow checker eliminan clases enteras de bugs en tiempo de compilación.",
      "Ha sido elegido el lenguaje 'más amado' por la comunidad de Stack Overflow durante ocho años consecutivos. Su adopción en el kernel de Linux y en proyectos de Microsoft marca un cambio de paradigma en sistemas.",
      "WebAssembly, drivers, sistemas operativos y herramientas de CLI son solo algunos de sus dominios. Rust no es solo un lenguaje, es una filosofía de que la seguridad y el rendimiento no deben ser opuestos."
    ]
  },
  {
    id: 4,
    name: "C++",
    year: 1985,
    color: "#00599C",
    neon: "#0099ff",
    icon: "🔩",
    tags: ["Systems", "Videojuegos", "Embebido"],
    bio: [
      "Bjarne Stroustrup extendió C con clases y orientación a objetos, creando un lenguaje que combina control de bajo nivel con abstracciones de alto nivel. Cuatro décadas después, sigue siendo insustituible.",
      "Los motores de videojuegos más potentes del mundo, como Unreal Engine, están escritos en C++. Los sistemas operativos, bases de datos y software de trading de alta frecuencia dependen de su rendimiento sin igual.",
      "Con los estándares modernos C++11, 17 y 23, el lenguaje ha evolucionado enormemente, adoptando características funcionales y de seguridad que lo mantienen relevante en la era del software moderno."
    ]
  },
  {
    id: 5,
    name: "TypeScript",
    year: 2012,
    color: "#3178C6",
    neon: "#5ba3f5",
    icon: "🔷",
    tags: ["Frontend", "Backend", "Tipado"],
    bio: [
      "Microsoft creó TypeScript para resolver el caos de los proyectos JavaScript a gran escala. Al añadir tipado estático opcional, transformó la experiencia de desarrollo en equipos y proyectos complejos.",
      "TypeScript compila a JavaScript puro, lo que significa que corre en cualquier lugar donde corra JS. Su integración con editores como VS Code ofrece autocompletado e inferencia de tipos que acelera el desarrollo.",
      "Adoptado por Angular como lenguaje principal y por la mayoría de proyectos React modernos, TypeScript se ha convertido en el estándar de facto para desarrollo frontend y backend profesional con Node.js."
    ]
  },
  {
    id: 6,
    name: "Go",
    year: 2009,
    color: "#00ADD8",
    neon: "#00ffcc",
    icon: "🐹",
    tags: ["Backend", "Cloud", "Concurrencia"],
    bio: [
      "Google diseñó Go para resolver sus propios problemas de escala: compilación lenta, gestión de dependencias caótica y dificultad para escribir software concurrente. El resultado fue un lenguaje sorprendentemente simple.",
      "Las goroutines y los channels hacen que la concurrencia en Go sea elegante y eficiente. Docker, Kubernetes y gran parte de la infraestructura cloud moderna están escritos en Go, lo que habla de su fiabilidad.",
      "Su compilación ultrarrápida, binarios estáticos sin dependencias y garbage collector de baja latencia lo convierten en la elección predilecta para microservicios, APIs y herramientas de línea de comandos."
    ]
  }
];
