/*!
 * TiTö lounge bar — datos editables del sitio.
 * Abre este archivo con el Bloc de notas para cambiar textos, teléfono, cócteles, sesiones y fotos.
 * Instrucciones completas en README.md.
 */
(function () {
  "use strict";

  window.__TITO__ = {
    brand: {
      name: "TiTö lounge bar",
      short: "TiTö",
      slogan: "Nos encanta la gente con buena vibra.",
      kicker: "Bar de copas · Coctelería de autor",
      locality: "C/ Diagonal del Palau, frente al MAHE · Elche",
      addressLine1: "C/ Diagonal del Palau",
      addressLine2: "Frente al MAHE · Elche (Alicante)",
      phoneDisplay: "965 74 95 06",
      phoneHref: "tel:+34965749506",
      whatsappNumber: "34965749506",
      instagramHandle: "@tito_loungebar",
      instagramUrl: "https://www.instagram.com/tito_loungebar/",
      facebookUrl: "https://www.facebook.com/titoloungebar/",
      mapsEmbedSrc: "https://maps.google.com/maps?q=Tit%C3%B6%20Lounge%20Bar%2C%20Carrer%20de%20la%20Diagonal%20del%20Palau%2C%20Elche&t=&z=16&ie=UTF8&iwloc=&output=embed",
      mapsLinkUrl: "https://maps.google.com/?q=Tit%C3%B6+Lounge+Bar,+Carrer+de+la+Diagonal+del+Palau,+Elche",
      capacity: 60,
      openDaysShort: "VIE · SÁB · DOM",
      hoursShort: "11:30 → 01:30",
      hours: [
        { day: "Viernes", time: "15:30 → 01:30" },
        { day: "Sábado", time: "11:30 → 01:30" },
        { day: "Domingo", time: "11:30 → 01:30" }
      ],
      year: 2026
    },

    cocktails: [
      {
        id: "penumbra",
        name: "Penumbra",
        series: "Casa",
        glass: "coupe",
        glassLabel: "Copa coupe",
        subtitle: "La copa de la casa",
        ingredients: ["Mezcal ahumado", "Vermut oscuro", "Toque de café"],
        description: "Ahumado, amargo y largo. Un sorbo lento para empezar la noche en su tono justo. Copa coupe sobre hielo de mano.",
        liquidColor: "#7a2a1c",
        accent: "#FF3D8B"
      },
      {
        id: "neon",
        name: "Neón",
        series: "Casa",
        glass: "highball",
        glassLabel: "Vaso highball",
        subtitle: "Gin tonic de autor",
        ingredients: ["Ginebra cítrica", "Tónica seca", "Piel de pomelo"],
        description: "Burbuja viva, cítrico afilado y un brillo que recuerda al letrero de la entrada. Highball alto, hielo limpio.",
        liquidColor: "#3DE2FF",
        accent: "#3DE2FF"
      },
      {
        id: "medianoche",
        name: "Medianoche",
        series: "Casa",
        glass: "martini",
        glassLabel: "Copa martini",
        subtitle: "Espresso martini",
        ingredients: ["Espresso reciente", "Vodka", "Licor de café"],
        description: "Café recién hecho y vodka helado, batido hasta dejar la espuma del color del cobre. Para la hora en que la pista calienta.",
        liquidColor: "#1c0e08",
        accent: "#C9A35B"
      },
      {
        id: "brasa",
        name: "Brasa",
        series: "Casa",
        glass: "old_fashioned",
        glassLabel: "Vaso old fashioned",
        subtitle: "Negroni con tequila",
        ingredients: ["Tequila reposado", "Campari", "Vermut rojo"],
        description: "Negroni reescrito con el ahumado del tequila reposado. Old fashioned, hielo macizo, piel de naranja quemada al pase.",
        liquidColor: "#b73422",
        accent: "#FF3D8B"
      },
      {
        id: "vermut-negro",
        name: "Vermut Negro",
        series: "Temporada",
        glass: "rocks",
        glassLabel: "Vaso rocks",
        subtitle: "Vermut largo de la casa",
        ingredients: ["Vermut casa", "Naranja confitada", "Hielo macizo"],
        description: "Vermut servido sobre hielo de mano, con una naranja confitada en la propia barra. Pensado para los que entran y aún no piden.",
        liquidColor: "#3a1a0e",
        accent: "#C9A35B"
      },
      {
        id: "sereno",
        name: "Sereno",
        series: "Temporada",
        glass: "wine",
        glassLabel: "Copa de vino",
        subtitle: "Spritz oscuro",
        ingredients: ["Aperol", "Cava seco", "Soda"],
        description: "Spritz reescrito en clave nocturna. Aperol, cava seco y soda fría. Para empezar sin pesar.",
        liquidColor: "#cc4a26",
        accent: "#FF3D8B"
      },
      {
        id: "aurora",
        name: "Aurora",
        series: "Temporada",
        glass: "flute",
        glassLabel: "Copa flute",
        subtitle: "French 75 con vermut",
        ingredients: ["Cava brut", "Ginebra", "Limón"],
        description: "Cava, ginebra y un toque de vermut blanco. Sube rápido, baja despacio.",
        liquidColor: "#e8c780",
        accent: "#C9A35B"
      },
      {
        id: "ultima-hora",
        name: "Última Hora",
        series: "Temporada",
        glass: "mug",
        glassLabel: "Taza",
        subtitle: "Café final de noche",
        ingredients: ["Espresso", "Ron añejo", "Crema"],
        description: "Para los que se quedan al cierre. Espresso, ron añejo y una nube de crema. Servido en taza pequeña.",
        liquidColor: "#1a0d05",
        accent: "#C9A35B"
      },
      {
        id: "veneno",
        name: "Veneno",
        series: "Temporada",
        glass: "snifter",
        glassLabel: "Copa snifter",
        subtitle: "Pisco sour de la casa",
        ingredients: ["Pisco", "Limón", "Cardamomo"],
        description: "Pisco peruano, limón y un golpe de cardamomo verde. Suave en boca, largo en cabeza.",
        liquidColor: "#d8c272",
        accent: "#3DE2FF"
      },
      {
        id: "vertigo",
        name: "Vértigo",
        series: "Temporada",
        glass: "hurricane",
        glassLabel: "Copa hurricane",
        subtitle: "Mai tai oscuro",
        ingredients: ["Ron añejo", "Curaçao seco", "Lima"],
        description: "Mai tai reescrito con ron añejo y curaçao seco. La copa que se pide cuando ya hay confianza.",
        liquidColor: "#a8341a",
        accent: "#FF3D8B"
      }
    ],

    sessions: [
      {
        day: "Viernes",
        genre: "House",
        note: "Selección de la casa.",
        icon: "house",
        accent: "#FF3D8B"
      },
      {
        day: "Sábado",
        genre: "Disco & Nu-Disco",
        note: "Pista llena, pies sueltos.",
        icon: "disco",
        accent: "#3DE2FF"
      },
      {
        day: "Domingo",
        genre: "Jazz & Electrónica suave",
        note: "Sesión lenta para cerrar la semana.",
        icon: "wave",
        accent: "#C9A35B"
      }
    ],

    gallery: [
      { file: "assets/img/gallery-01.webp", alt: "Daiquiri clásico en copa" },
      { file: "assets/img/gallery-02.webp", alt: "Humo sobre fondo oscuro" },
      { file: "assets/img/gallery-03.webp", alt: "Vaso de whisky con hielo" },
      { file: "assets/img/gallery-04.webp", alt: "Brindis bajo luces de neón" },
      { file: "assets/img/gallery-05.webp", alt: "Bartender exprimiendo cítricos" },
      { file: "assets/img/gallery-06.webp", alt: "Sirviendo dos copas de cava" },
      { file: "assets/img/gallery-07.webp", alt: "Botella de ron de autor" },
      { file: "assets/img/gallery-08.webp", alt: "Luces de escenario de colores" },
      { file: "assets/img/gallery-09.webp", alt: "Macro de una copa sirviéndose" },
      { file: "assets/img/gallery-10.webp", alt: "Espresso martini en copa" },
      { file: "assets/img/gallery-11.webp", alt: "Bola de discoteca en la penumbra" },
      { file: "assets/img/gallery-12.webp", alt: "Gin tonic con sus ingredientes" },
      { file: "assets/img/gallery-13.webp", alt: "Old fashioned sobre la barra" },
      { file: "assets/img/gallery-14.webp", alt: "Interior de barra en penumbra" },
      { file: "assets/img/gallery-15.webp", alt: "Cóctel con twist de cítrico" },
      { file: "assets/img/gallery-16.webp", alt: "Velas encendidas en la barra" }
    ]
  };
})();
