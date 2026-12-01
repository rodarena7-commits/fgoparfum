const CONFIG = {
  whatsappNumber: '5491135931975', // Formatted for WhatsApp URL link (+54 9 11 3593-1975)
  shopName: 'FGOParfum',
  providerName: 'Sherú Aromas',
  currency: '$',
};

const PRODUCTS = [
  {
    "id": "sheru-343579335",
    "name": "Difusor spicy lemon 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor Saphirus 60ml",
    "price": 3000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-spicy-lemon-fb-saphirus-color-1-84d2cadefb288737e117786099031798-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor spicy lemon 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de spicy lemon 60ml.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-343579082",
    "name": "Difusor buttermilk 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-buttermilk-fb-saphirus-1-f3650bcbc80c0752c217786098603148-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor buttermilk 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343578832",
    "name": "Difusor amanecer citríco 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-amanecer-citrico-fb-saphirus-color-1-9c5ec361d0c7a5487017786098025586-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor amanecer citríco 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343578554",
    "name": "Difusor frutas exóticas 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-frutas-exoticas-fb-saphirus-color-1-5899dc5df41d1d7a7717786097796651-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor frutas exóticas 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343578427",
    "name": "Difusor corazón de moras 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-corazon-moras-fb-saphirus-color-1-5cdd79c2d2b38bcf2717786097431194-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor corazón de moras 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343577903",
    "name": "Difusor honey elixir 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/https___academia-saphirus-com-ar_wp-content_uploads_2026_04_20260429-difusor-mini-honey-elixir-fb-saphirus-color-1024x1024-7da47c179be2508ddf17786096765299-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor honey elixir 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343577661",
    "name": "Difusor bomba tropical 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-bomba-tropical-fb-saphirus-color-1-e25fdca6e03db3033817786096373784-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor bomba tropical 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343577501",
    "name": "Difusor jardín marino 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-jardin-marino-fb-saphirus-color-1-9e277e4a5ff889428517786096065371-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor jardín marino 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343577273",
    "name": "Difusor vainilla caramel 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-vanilla-caramel-fb-saphirus-1-2d31550b97f1e987bf17786095550556-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor vainilla caramel 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343576967",
    "name": "Difusor sweet bubble 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-sweet-bubble-fb-saphirus-color-1-ea6b975142d512ff0217786095157473-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor sweet bubble 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343576641",
    "name": "Difusor strawberry and roses 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-strawberry-and-roses-fb-saphirus-color-1-dfb403485639af198817786094712207-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor strawberry and roses 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343576352",
    "name": "Difusor brisa floral 60ml",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260429-difusor-mini-brisa-floral-fb-saphirus-color-1-67df500f6ca953238617786093442463-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor brisa floral 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343560928",
    "name": "Desengrasante 500ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251016-desengrasante-shiny-2-01kbdk7dgtdq5c6y86c90fjksd-b43e4bc57bb40afc4c17786053910095-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Desengrasante 500ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-343560748",
    "name": "Limpiavidrios 500ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251016-limpiavidrios-shiny-4-700x700-01kb0s56a9zss0qtxa5qex6v91-23bbda96da6d41f11817786053381645-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Limpiavidrios 500ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-337190162",
    "name": "Limpiador Líquido Flores Delicadas",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260226-limpiador-liquido-flores-delicadas-shiny-73940b3df4aa90a49e17758379384388-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Limpiador Líquido Flores Delicadas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-337190004",
    "name": "Limpiador Líquido Triunfo Oceánico",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260226-limpiador-liquido-triunfo-oceanico-shiny-bdb037b11a38d57f9e17758378920520-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Limpiador Líquido Triunfo Oceánico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-337189895",
    "name": "Limpiador Líquido Dulzura Intensa",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260226-limpiador-liquido-dulzura-intensa-3e41bd09d4a97f4ee517758378412080-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Limpiador Líquido Dulzura Intensa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-337189345",
    "name": "Limpiador Líquido Frutos Del Sol",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20260226-limpiador-liquido-frutos-del-sol-shiny-16b22c47f9d6c2bb2417758373588194-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Limpiador Líquido Frutos Del Sol. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335454674",
    "name": "Difusor Star Wars Darth Vader",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-darth-vader-saphirus-fb-1_5_11zon-d5439a217e8b88f59e17750701805186-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Difusor Star Wars Darth Vader. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335454338",
    "name": "Difusor Rayo Mcqueen",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-cars-saphirus-fb-1_4_11zon-ef358defc30a6ff2ed17750701493810-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Rayo Mcqueen. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335453925",
    "name": "Difusor Ángel",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-angel-saphirus-fb-1_1_11zon-3eedf11e5b739439a317750701130768-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Ángel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335453541",
    "name": "Difusor Woody &amp; Jessie",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-woody-y-jessie-saphirus-fb-1_20_11zon-af730d8c3fcf5f403a17750700767971-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Difusor Woody &amp; Jessie. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335453170",
    "name": "Difusor Woody &amp; Buzz Lightyear",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-woody-y-buzz-saphirus-fb-1_19_11zon-3538eb42a02fe7311217750700403670-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Difusor Woody &amp; Buzz Lightyear. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335452901",
    "name": "Difusor Stitch &amp; Ángel",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-stitchy-angel-saphirus-fb-1_18_11zon-7b3b81c5c5117afe0117750699936200-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Stitch &amp; Ángel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335452695",
    "name": "Difusor Stitch",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-stitch-saphirus-fb-1_17_11zon-c441f08df68cd108f217750699551576-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Stitch. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335452439",
    "name": "Difusor Marvel Spiderman",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-spiderman-saphirus-fb-1_16_11zon-832de0cf5ed9c3100617750699042971-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Marvel Spiderman. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335452094",
    "name": "Difusor Star Wars R2D2",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-r2-d2-saphirus-fb-1_15_11zon-4d0e5ca3834c3c0edc17750698486207-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Star Wars R2D2. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335451855",
    "name": "Difusor Disney Princesa",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-princesa-saphirus-fb-1_14_11zon-2892783885d7f5e3a717750698114835-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Disney Princesa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335451518",
    "name": "Difusor Moana",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-moana-saphirus-fb-1_13_11zon-2abcd188d707e59e8d17750697700784-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Moana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335451243",
    "name": "Difusor Minnie Mouse",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-minnie-saphirus-fb-1_12_11zon-21b45438d1634c02a317750697283196-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Minnie Mouse. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335450801",
    "name": "Difusor Mickey Mouse",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-mickey-saphirus-fb-1_11_11zon-49c32342f0c143c17117750696751446-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Mickey Mouse. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335450547",
    "name": "Difusor Star Wars Mandalorian &amp; Grogu",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-mandalorian-saphirus-fb-1_10_11zon-2df49a4a0c56dc5c3917750696393801-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Star Wars Mandalorian &amp; Grogu. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335450364",
    "name": "Difusor Lotso",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-lotso-saphirus-fb-1_9_11zon-ca985bc11a0c5c069e17750696102194-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Lotso. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335450190",
    "name": "Difusor Avengers Iron Man",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-iron-man-saphirus-fb-1_8_11zon-f2526d055bdb4536bb17750695683519-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Avengers Iron Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335450082",
    "name": "Difusor Avengers Hulk",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-hulk-saphirus-fb-1_7_11zon-0e936f77148b496e9c17750695386285-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Avengers Hulk. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335449952",
    "name": "Difusor Frozen Olaf, Ana &amp; Elsa",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-anna-elsa-y-olaf-saphirus-fb-1_3_11zon-1ac763578c2b93ca6317750695049406-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Frozen Olaf, Ana &amp; Elsa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335449814",
    "name": "Difusor Frozen Ana &amp; Elsa",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-anna-y-elsa-saphirus-fb-1_2_11zon-86fd33e60e38ff366017750694600976-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Frozen Ana &amp; Elsa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335449619",
    "name": "Difusor Frozen Elsa",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/2025_11_25-difusor-elsa-saphirus-fb-1_6_11zon-83564075a7115a5cb517750694056347-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Frozen Elsa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335449130",
    "name": "Textil Frozen Elsa",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-frozen-elsa-eb4404412b8b356d0017750692985102-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Frozen Elsa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335449011",
    "name": "Textil Frozen Ana &amp; Elsa",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-frozen-elsa-ana-442bc4e767554987d317750692691136-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Frozen Ana &amp; Elsa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335448847",
    "name": "Textil Frozen Olaf, Ana &amp; Elsa",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-frozen-elsa-ana-olaf-46f31556dc511842b717750692301579-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Frozen Olaf, Ana &amp; Elsa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335448689",
    "name": "Textil Avengers Hulk",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-hulk-8fa25277041964dded17750691960955-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Avengers Hulk. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335448546",
    "name": "Textil Avengers Iron Man",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-iron-man-208f011d3f750b0b9317750691628762-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Avengers Iron Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335448399",
    "name": "Textil Lotso",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-lotso-c1df690a272734de3c17750691208340-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Lotso. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335448264",
    "name": "Textil Star Wars Mandalorian &amp; Grogu",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-mandalorian-36c078bd520dcbf26117750690884384-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Star Wars Mandalorian &amp; Grogu. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335448100",
    "name": "Textil Mickey Mouse",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-mickey-a3e691483eead3752817750690523902-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Mickey Mouse. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335447937",
    "name": "Textil Minnie Mouse",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-minnie-2c0bf53cfc6c1f078017750690196939-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Minnie Mouse. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335447839",
    "name": "Textil Moana",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-moana-ac8039365a8381415b17750689911700-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Moana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335447724",
    "name": "Textil Disney Princesa",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-princesa-1016a4a3549f78c73c17750689619318-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Disney Princesa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335447579",
    "name": "Textil Star Wars R2D2",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-r2d2-4d605195c2a77cafa317750689340384-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Star Wars R2D2. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335447430",
    "name": "Textil Marvel Spiderman",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-spiderman-d8838eb2a983f029d417750688884391-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Marvel Spiderman. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335447201",
    "name": "Textil Stitch",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-stitch-e2db717e0ae228772817750688352994-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Stitch. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335447020",
    "name": "Textil Stitch &amp; Ángel",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-stitch-y-angel-76353377fee2afb55917750688070260-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Stitch &amp; Ángel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335446860",
    "name": "Textil Woody &amp; Buzz Lightyear",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-woody-buzz-182c71a073be46e96117750687751111-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Woody &amp; Buzz Lightyear. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335446714",
    "name": "Textil Woody &amp; Jessie",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-woody-y-jessie-20898b3273161542b817750687434911-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Woody &amp; Jessie. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335446572",
    "name": "Textil Ángel",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-angel-0a3c31be3a7a1020b417750687073740-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Ángel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335446392",
    "name": "Textil Rayo Mcqueen",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-cars-0e6417b9346442fd0017750686736943-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Rayo Mcqueen. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335446066",
    "name": "Textil Star Wars Darth Vader",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251125-textil-disney-darth-vader-b2e65e83c8051d302c17750685735561-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Star Wars Darth Vader. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335445194",
    "name": "Mickey peluche Disney",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251203-peluches-mickey-saphirus-fb_2_11zon-8317a5681a118198a717750684310289-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Mickey peluche Disney. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335445086",
    "name": "Minnie peluche Disney",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251203-peluches-minnie-saphirus-fb_3_11zon-3973ef1166e303dbf217750683913136-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Minnie peluche Disney. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335444916",
    "name": "Olaf peluche Disney",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251203-peluches-olaf-saphirus-fb_4_11zon-829b62d51489a8abb617750683676863-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Olaf peluche Disney. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335444562",
    "name": "Stitch peluche Disney",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251203-peluches-stitch-saphirus-fb_5_11zon-f25a7d403b05c055f717750682931618-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Stitch peluche Disney. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-335444399",
    "name": "Lotso peluche Disney",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20251203-peluches-lotso-saphirus-fb_1_11zon-4254fe34d7cb00631d17750682509657-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Lotso peluche Disney. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181922664",
    "name": "Aceite para Hornillos Bamboo",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_bamboo-d068392a9b1fba2a4117083475409313-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Bamboo.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181923982",
    "name": "Aceite para Hornillos Citronella",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_citronella-cd30a8f406491cc85417083483037513-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Citronella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Citronella.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181924144",
    "name": "Aceite para Hornillos Coco Vai",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_cocovai-5921b67239463a090c17083475632973-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Coco Vai.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181924679",
    "name": "Aceite para Hornillos Eucaliptus",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_eucaliptus-02ce1a314927c64e5d17083480421533-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Eucaliptus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Eucaliptus.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181925226",
    "name": "Aceite para Hornillos Flores Blancas",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_floresblancas-846cefe3c801adfd0a17083475800809-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Flores Blancas.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181931187",
    "name": "Aceite para Hornillos Green",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_green-8a694688143a71ab6b17083476117864-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Green. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Green.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181933960",
    "name": "Aceite para Hornillos Incienso",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_incienso-1f254110002cc7de6917083481938159-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Incienso. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Incienso.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181935506",
    "name": "Aceite para Hornillos Jazmín",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_jazmin-e4ec301c036a50cb1017083476300851-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Jazmín. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Jazmín.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181935821",
    "name": "Aceite para Hornillos Lavanda",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_lavanda-a629e192869994c8c017083476449379-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Lavanda.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181940187",
    "name": "Aceite para Hornillos Limón",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_limon-32b33a8ac843f4e05d17083476602009-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Limón.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181940333",
    "name": "Aceite para Hornillos Linah",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_linah-67ac7aa2eae224085917083476810025-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Linah.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181940426",
    "name": "Aceite para Hornillos Manzana Canela",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_manzanacanela-9405dba23b91a8b4ae17083476992856-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Manzana Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Manzana Canela.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181940568",
    "name": "Aceite para Hornillos Miel y Limón",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_mielylimon-7a0a8f26850f63bcb817083477917857-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Miel y Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Miel y Limón.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181940655",
    "name": "Aceite para Hornillos Mirra",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_mirra-d7f27f16c1172850d317083482134289-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Mirra. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Mirra.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181940813",
    "name": "Aceite para Hornillos Musk",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_musk-d52aa2429030bcc64e17083483269476-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Musk. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Musk.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181941259",
    "name": "Aceite para Hornillos Nag Champa",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_nagchampa-e839861dee6921999117083482546236-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Nag Champa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Nag Champa.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181941582",
    "name": "Aceite para Hornillos Naranja Pimienta",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_naranjapimienta-1b7add5db322083fa417083479760070-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Naranja Pimienta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Naranja Pimienta.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181941789",
    "name": "Aceite para Hornillos Orange",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_orange-2921da336e09c362ab17083477257686-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Orange. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Orange.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181942009",
    "name": "Aceite para Hornillos Oriente",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_oriente-1c8fbdcaebe810090517083477458813-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Oriente. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Oriente.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181942301",
    "name": "Aceite para Hornillos Palo Santo",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_palosanto-73af283a1b04323c4317083479117062-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Palo Santo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Palo Santo.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181942595",
    "name": "Aceite para Hornillos Papaya",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_papaya-c4e9736d83eea4c28517083477638419-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Papaya. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Papaya.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181942829",
    "name": "Aceite para Hornillos Patchouly",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_patchouly-2cac0dac964ea9df6f17083480054117-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Patchouly. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Patchouly.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181943569",
    "name": "Aceite para Hornillos Sándalo",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_sandalo-805b8bd5a1a8d6155817083482838029-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Sándalo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Sándalo.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181943691",
    "name": "Aceite para Hornillos Vainilla",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite_vainilla-382a06adc397bc67d417083478056805-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Vainilla.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181944105",
    "name": "Aceite para Hornillos Amber",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite-amber-1-ec6a7e3836f878bf3c17086281552507-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Amber. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Amber.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181944854",
    "name": "Aceite para Hornillos Cinnamon",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite-cinnamon-1-1402fc882ff5c662ac17086282257516-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Cinnamon. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Cinnamon.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181944966",
    "name": "Aceite para Hornillos New Delhi",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/dlishhyocshupkalco90wgtzdussujxmdf7hdmdw-1-771e4040e6ef58a60b17086284950235-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos New Delhi. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos New Delhi.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181945200",
    "name": "Aceite para Hornillos Vrindavan",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/dv08ezrvvuz5nunfnvh1mes7qoqqaj4zltrdtno6-4-f2e8cd2f82c30e13a717086285398460-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Vrindavan. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Vrindavan.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181945287",
    "name": "Aceite para Hornillos Bergamota",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aceites-bergamota11-603ce6ad9a733739e416935857829050-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Bergamota. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Bergamota.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181946067",
    "name": "Aceite para Hornillos Mango",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aceites-mango-2c7720111d73a0720617086287544636-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Mango. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Mango.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181946170",
    "name": "Aceite para Hornillos Menta",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aceites-menta-40621d56883a02666517086286972603-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Menta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Menta.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181946252",
    "name": "Aceite para Hornillos Night Queen",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aceites-queen-2a31b9a5078f3f070017086286250240-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Night Queen. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Night Queen.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-181963140",
    "name": "Aerosol Sandía Pepino",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-sandia-pepino-924556d799dcc1134117067228587240-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Sandía Pepino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181963283",
    "name": "Aerosol Bergamota y Naranja",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-bergamota-y-naranja-94e06f1e555f0e347c17072443015392-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Bergamota y Naranja. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181963695",
    "name": "Aerosol Bouquet Floral",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-bouquet-floral-33b739ed0a506c0be617072442538902-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Bouquet Floral. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181964054",
    "name": "Aerosol Café au Chocolat",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-cafe-au-chocolate-3bcb5335fe9465c21317067228976758-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Café au Chocolat. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181964233",
    "name": "Aerosol Naranja y Chocolate",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-chocolate-y-naranja-dc18506a020486d80317067231619114-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Naranja y Chocolate. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181964353",
    "name": "Aerosol Ciruela",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-ciruela-65ea18b8d649a366fa17072442794124-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Ciruela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181964682",
    "name": "Aerosol Lavanda y Te Verde",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-lavanda-y-te-verde-f6f0c019c323349c7117067235726487-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Lavanda y Te Verde. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181964997",
    "name": "Aerosol Pera y Durazno",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-pera-y-durazno-324a357abb76b32dea17072443596735-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Pera y Durazno. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181965121",
    "name": "Aerosol Pomelo Rosado",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-pomelo-rosado-3b30780bc3f64c44ff17072443297105-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Pomelo Rosado. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181965298",
    "name": "Aerosol Vainilla Tonka",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol-saphirus-vainilla-tonka-c34329cec03beebd9117067231869422-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aerosol Vainilla Tonka. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181965489",
    "name": "Aerosol Amour",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-amour-9a137b92e15f85cc6817072461132935-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Amour. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181965642",
    "name": "Aerosol Angel",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-angel-089faef02efa42ed3f17072454824490-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Angel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181965983",
    "name": "Aerosol Antitabaco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-antitabaco-b483d68346ab535e7d17072442260080-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Antitabaco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181966300",
    "name": "Aerosol Apolo",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-apolo-29d23d41773002a34e17072470197789-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Apolo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181966419",
    "name": "Aerosol Apple",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-apple-c9eac6a78bdf74336f17072451317592-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Apple. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181966581",
    "name": "Aerosol Bamboo",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-bamboo-e56237595e73e7455f17072467482822-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181966721",
    "name": "Aerosol Bebé",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-bebe-2099d8eba477e2487817072452979767-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Bebé. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181966885",
    "name": "Aerosol Blue",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-blue-7ade407170852b6e9517072469558483-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Blue. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181967056",
    "name": "Aerosol Breeze",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-breeze-441616c76daf3b2c4b17072440805803-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Breeze. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181967214",
    "name": "Aerosol Bubblegum",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-bubblegum-ca8cdddb5fc33c75a917072469957469-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Bubblegum. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181967369",
    "name": "Aerosol Cappuccino",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-cappuccino-f3cb93222e1636b1f117072450869914-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Cappuccino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181967478",
    "name": "Aerosol Citronella",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-citronella-d9ce89c68f6208d1b217072450055059-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Citronella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181967574",
    "name": "Aerosol Citrus",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-citrus-34af9d1f54441559d117072465873613-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Citrus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181968196",
    "name": "Aerosol Coco Maracuyá",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-coco-maracuya-ab1668015ff133967017072441593606-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aerosol Coco Maracuyá. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181968330",
    "name": "Aerosol Coco Vai",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-coco-vai-9ad1d08232cbe2d2f917072466122745-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aerosol Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181968508",
    "name": "Aerosol Cony",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-cony-f2cb3095581ef0ed3017072462051738-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Cony. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181968638",
    "name": "Aerosol Cristóbal",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-cristobal-bb8ca9ef52e1cf149017072436834374-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Cristóbal. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181968771",
    "name": "Aerosol Damasco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-damasco-ca7d302ef280b47b6a17072450622651-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Damasco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181969225",
    "name": "Aerosol Daniel",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-daniel-438036fec17ce502fb17072462231315-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Daniel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181969455",
    "name": "Aerosol Duvet",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-duvet-f1114461bd8b6e009b17072450320494-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Duvet. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181969623",
    "name": "Aerosol Etiqueta",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-etiqueta-8dd5303a28812673f117072462434584-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Etiqueta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181969904",
    "name": "Aerosol Fantasía",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-fantasia-65d72b884c2ff0793a17072462609838-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Fantasía. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181970038",
    "name": "Aerosol Faren",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-faren-381bbc31a1e2e3044517072470808915-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Faren. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181975261",
    "name": "Aerosol Flores Blancas",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-flores-blancas-e9aa58c533a19473a817072462858934-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181977333",
    "name": "Aerosol Flowers",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-flowers-401f5ca40629fd331f17072467735512-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Flowers. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181979353",
    "name": "Aerosol Frutilla",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-frutilla-f5ec57d9135e33722217072438096100-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Frutilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181979664",
    "name": "Aerosol Green",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-green-56cabd8eb475690beb17072471199989-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Green. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-181983896",
    "name": "Aerosol Guaraná",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-guarana-b5d52ed485fcb71ca817072453542363-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Guaraná. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182043651",
    "name": "Aerosol Hawai",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-hawai-cdae1b31d2412e25a517072453985636-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Hawai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182043886",
    "name": "Aerosol Indiana",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-indiana-2bb0f12b37128201b517072470622123-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Indiana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182044054",
    "name": "Aerosol Invicto",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-invicto-4b00f71d02a3f6e2cd17072448813985-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Invicto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182044186",
    "name": "Aerosol Jazmín",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-jazmin-cb12c15ff0bb32331617072452078434-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Jazmín. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182170564",
    "name": "Aerosol Lady",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-lady-e30d878474870d094917072451077653-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Lady. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182170638",
    "name": "Aerosol Lavanda",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-lavanda-09c89f3ee63290513017072463087178-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182170719",
    "name": "Aerosol Limón",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-limon-f91f7eeef21f0fd97017072463512748-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182171170",
    "name": "Aerosol Limón Dulce y Vainilla",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-limon-dulce-y-vainilla-284a37bab86aa539ff17072439714748-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Limón Dulce y Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182171300",
    "name": "Aerosol Linah",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-linah-29454b306d6ad504df17072454199738-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182171459",
    "name": "Aerosol Lola",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-lola-d55c3480478d81f22417072471013623-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Lola. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182171672",
    "name": "Aerosol London",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-london-542fe35ad3c13d914717072449139975-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol London. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182171778",
    "name": "Aerosol Magnolia y Fresias",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-magnolia-y-fresia-a68d730fb6770f9bc217072436453550-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Magnolia y Fresias. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182171866",
    "name": "Aerosol Mandarina",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-mandarina-341a16b91f0ffaf55117072463751298-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Mandarina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182171949",
    "name": "Aerosol Manzana Canela",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-manzana-y-canela-4c0fda9e9905ce6ec817072469323834-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Manzana Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182172021",
    "name": "Aerosol Maracuyá",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-maracuya-b649f2530a5f428fc417072470398910-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Maracuyá. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182172084",
    "name": "Aerosol Marino",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-marino-8222a3f7c5df2e7dcd17072452275214-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Marino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182172194",
    "name": "Aerosol Melón",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-melon-9da3789e056d4abc6017072464040316-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Melón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182172258",
    "name": "Aerosol Mery",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-mery-4f17c293a8c7f2eabc17072448450923-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Mery. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182172340",
    "name": "Aerosol Miel y Limón",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-miel-y-limon-3521bfd49330ecc13e17072471417256-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Miel y Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175074",
    "name": "Aerosol Mito",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-mito-ab530ffebae114d6a017072466301724-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Mito. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175160",
    "name": "Aerosol Mix Tropical",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-mix-tropical-233f97f331dde71a0917072441938315-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Mix Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175238",
    "name": "Aerosol Naranja Pimienta",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-naranja-pimienta-5313f2e9fa6b3e51c317072438462562-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Naranja Pimienta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175314",
    "name": "Aerosol New York",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-new-york-2924ebfc1354613d8817072439137531-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol New York. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175404",
    "name": "Aerosol Nina",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-nina-3e66c9d323a46a460517072451867432-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Nina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175521",
    "name": "Aerosol Olympic",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-olympic-653ac8baf23d9fcde917072438799532-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Olympic. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175628",
    "name": "Aerosol One Million",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-one-million-ccc8904f56e085606817072452528861-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol One Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-182175726",
    "name": "Aerosol Orange",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-orange-96e6f7990ea0e83aac17072467219996-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Orange. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175804",
    "name": "Aerosol Oriente",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-oriente-5c0fdee9dd7c59c8cd17072453772248-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Oriente. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175895",
    "name": "Aerosol Palace",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-palace-518f2245085c751eaa17072440234753-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Palace. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182175993",
    "name": "Aerosol Palo Santo",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-palo-santo-d1f98f3e6a89c210c017072437542693-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Palo Santo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176054",
    "name": "Aerosol Papaya",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-papaya-e613f97e5a4796a08317072465256115-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Papaya. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176252",
    "name": "Aerosol Patio",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-patio-988db8d5ea4274bdab17072465482486-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Patio. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176318",
    "name": "Aerosol Paula",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-paula-cd81325a058555433817072435376686-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Paula. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176418",
    "name": "Aerosol Peras y Flores",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-peras-y-flores-fab1af23d377016cfa17072453258448-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Peras y Flores. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176507",
    "name": "Aerosol Pitanga",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-pitanga-a051f424bb870605b817072452792191-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Pitanga. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176605",
    "name": "Aerosol Rocío",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-rocio-31192f2a6cf8d0a6ba17072454378940-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Rocío. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176699",
    "name": "Aerosol Rosas",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-rosas-9408497bf8fc86d3b017072471588515-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Rosas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176794",
    "name": "Aerosol Tilo",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-tilo-d0bd19d9d0305066e017072471753696-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Tilo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176872",
    "name": "Aerosol Tokyo",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-tokyo-7f18d7a1f10c03011517072454620831-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Tokyo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182176956",
    "name": "Aerosol Tropical",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-tropical-2584b34d167bdd815917072464279466-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182177027",
    "name": "Aerosol Uva",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-uva-3af43cb7b871f3619317072465667214-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182177106",
    "name": "Aerosol Vainilla",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-vainilla-b99a8c6629d7ba1a5d17072464899282-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aerosol Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182177195",
    "name": "Aerosol Verbena",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-verbena-797e62459de7627a3a17067222689177-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Verbena. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182177273",
    "name": "Aerosol Violetas",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 2900,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aerosoles-violetas-b44e2a746044f47c6717067222062528-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Violetas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182178362",
    "name": "Antihumedad Percha 250g",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/anthumedad-250-a846ebdd9a9bfac34d17086289096234-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Antihumedad Percha 250g. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182178820",
    "name": "Antihumedad 285g",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/anthumedad-foto-producto-285-006cf966d09852a9b117086290217715-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Antihumedad 285g. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182181229",
    "name": "Caritas Aqua",
    "category": "otros",
    "categoryLabel": "Caritas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aqua-1200x1200-1-9c52ee14807224f73617086291265672-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Caritas Aqua. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182181308",
    "name": "Caritas Caribe",
    "category": "otros",
    "categoryLabel": "Caritas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/caribe-1200x1200-1-cf55fc4a4992d86db617086293711651-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Caritas Caribe. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182181392",
    "name": "Caritas Frutos Rojos",
    "category": "otros",
    "categoryLabel": "Caritas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/frutos-rojos-1200x1200-1-f9e659873eb5018f4a17086294186650-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Caritas Frutos Rojos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182181508",
    "name": "Caritas Sport",
    "category": "otros",
    "categoryLabel": "Caritas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sport-1200x1200-1-145ba2fcb16cd2a5a717086293569626-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Caritas Sport. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182185408",
    "name": "Caritas Lima Limón",
    "category": "otros",
    "categoryLabel": "Caritas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/lima-limon-1200x1200-1-3351f04e1ebf12e70217086294027534-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Caritas Lima Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182185529",
    "name": "Caritas Manzana",
    "category": "otros",
    "categoryLabel": "Caritas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/manzana-1200x1200-1-be4b06fb1fc248816017086293427777-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Caritas Manzana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182185598",
    "name": "Caritas Multifruta",
    "category": "otros",
    "categoryLabel": "Caritas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/multifruta-1200x1200-1-21bf2a8cb92643ca1a17086293245603-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Caritas Multifruta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182185664",
    "name": "Caritas Naranja",
    "category": "otros",
    "categoryLabel": "Caritas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/naranja-1200x1200-1-eec14bb1e502a89ba217086293876290-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Caritas Naranja. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182189566",
    "name": "Difusor Fresias &amp; Bergamota",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-fresias-y-bergamota-saphirus21-43bd7f6a6783d53c0f16938420903629-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Fresias &amp; Bergamota. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182189770",
    "name": "Difusor Frutos Patagónicos",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-frutos-patagonicos-saphirus1-7ae78198d686d1ef9616938421360825-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Frutos Patagónicos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182189948",
    "name": "Difusor Café au Chocolat",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-saphirus-cafe-au-chocolate-2-430x4301-83735e385886216c5316938421876265-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Café au Chocolat. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182190041",
    "name": "Difusor Lavanda y Te Verde",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-saphirus-lavanda-y-te-verde-11-3cf88b03236b3f822216938422299535-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Lavanda y Te Verde. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182191298",
    "name": "Difusor Naranja &amp; Chocolate",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-saphirus-naranja-y-chocolate-11-7c75b9ac65cb4ab7de16938428327609-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Naranja &amp; Chocolate. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182191478",
    "name": "Difusor Pera y Durazno",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-saphirus-pera-y-durazno-11-4f5c59d82e2eb04d0516938429382022-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Pera y Durazno. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182191572",
    "name": "Difusor Pomelo Rosado",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-saphirus-pomelo-rosado-11-428fcaf979c0db7f5516938429752916-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Pomelo Rosado. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182191651",
    "name": "Difusor Vainilla Tonka",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-saphirus-vainilla-tonka-11-eb3ee7192917107b1816938430238446-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor Vainilla Tonka. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182193491",
    "name": "Difusor Citrus",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusor-citrus-conjunto-b42c8477f4f51df9fd17072485874262-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Citrus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182193591",
    "name": "Difusor Adventure",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-adventure1-713b8a6475906e789216938443365240-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Adventure. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182193652",
    "name": "Difusor Amour",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-amour1-cc61826b4e55e3c52216938443871268-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Amour. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182193783",
    "name": "Difusor Apple",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-apple1-af42547e9a6994ac4216938444740894-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Apple. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182193947",
    "name": "Difusor Bamboo",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-bamboo1-37bc2eb834fffefc0e16938445945136-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194037",
    "name": "Difusor Bebé",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-bebe1-e2b04e3e9a7ef9f00b16938446711430-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Bebé. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194143",
    "name": "Difusor Bella",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-bella1-e51b6a5cfce069d4ee16938447503154-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Bella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-182194232",
    "name": "Difusor Bubblegum",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-bubblegum1-30cd0ea3265482301d16938448238238-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Bubblegum. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194319",
    "name": "Difusor Cappuccino",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-cappuccino1-b4616647109f8f9fa916938448554216-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Cappuccino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194391",
    "name": "Difusor Citronella",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-citronella1-e8ef46b28aa11f1c3e16938448762454-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Citronella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194468",
    "name": "Difusor Coco Vai",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-coco-vai1-a0cb7da9db8c32ee7716938448998734-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194565",
    "name": "Difusor Cony",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-cony-2d935b6bdbde52d79517072486608272-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Cony. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194647",
    "name": "Difusor Cristóbal",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-cristobal1-36bf4641c42a24279216938449928307-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Cristóbal. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194753",
    "name": "Difusor Damasco",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-damasco1-c8e4846b89dc473c3616938450459280-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Damasco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194868",
    "name": "Difusor Flores Blancas",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-flores-blancas-24fb16ca6c6a74b21517072486823314-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182194956",
    "name": "Difusor Flowers",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-flowers1-def1d882cdf96cf6a016938451469043-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Flowers. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195034",
    "name": "Difusor Green",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-green1-95757c81ee35c6ca1a16938451958931-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Green. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195126",
    "name": "Difusor Guaraná",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-guarana1-0ed9ba6e0dbfce70d116938452489658-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Guaraná. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195185",
    "name": "Difusor Hawai",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-hawai-3ce1da50e354d07da517072487048867-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Hawai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195273",
    "name": "Difusor Indiana",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-indiana1-cf0e6d6fd5cb66dc0416938453501097-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Indiana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195332",
    "name": "Difusor Invicto",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-invicto1-d4c560073491c60f4616938453918458-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Invicto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195421",
    "name": "Difusor Jazmín",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-jazmin-e83754936cecde487017072507227385-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Jazmín. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195493",
    "name": "Difusor Lavanda",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-lavanda1-3ed3bd099a9bd50aa816938454985085-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195602",
    "name": "Difusor Limón",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-limon1-4c557857063d0ef9c616938455540325-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195678",
    "name": "Difusor Limón Dulce y Vainilla",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-limon-dulce-vainilla1-962d691fe0eb68160516938456003875-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Limón Dulce y Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195754",
    "name": "Difusor Linah",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-linah1-5b2abb2eadbce748e016938456546763-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195846",
    "name": "Difusor Lola",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-lola1-540154eb7c207b4c2716938457091884-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Lola. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182195934",
    "name": "Difusor London",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-london1-35d5951610e2e000a316938457704416-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor London. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182196011",
    "name": "Difusor Magnolia y Fresias",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-magnolia-fresias1-e467bb38a20ece1b7716938458221831-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Magnolia y Fresias. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182196144",
    "name": "Difusor Manzana Canela",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-manzana-canela1-c54bd75f68af759b0516938458857176-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Manzana Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182196265",
    "name": "Difusor Maracuyá",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-maracuya1-3998330fbad45baace16938459499733-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Maracuyá. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182196525",
    "name": "Difusor Marino",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-marino1-e45ebb5d9f69b13dfd16938460274363-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Marino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182196724",
    "name": "Difusor Melón",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-melon1-d0a3637af5da7761e316938460847275-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Melón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182196858",
    "name": "Difusor Mery",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-mery1-0aec66e0f18f4ed97e16938461410508-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Mery. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182196933",
    "name": "Difusor Miel y Limón",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-miel-limon1-bdb695f7dc1d52f2b016938461890736-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Miel y Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182196996",
    "name": "Difusor Naranja Pimienta",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-naranja-pimienta1-916335799840ae39e716938462337284-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Naranja Pimienta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182197073",
    "name": "Difusor Nina",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-nina1-4098bc71ec3151b6e816938462890582-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Nina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182197154",
    "name": "Difusor Orange",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-orange1-b01c553fcf2a910cbe16938463531385-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Orange. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182197241",
    "name": "Difusor Oriente",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-oriente-6911d35e5ccc2d4e7217072503002763-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Oriente. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182197333",
    "name": "Difusor Palo Santo",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-palo-santo1-e1b0bb50a37e62876716938464629457-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Palo Santo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182197416",
    "name": "Difusor Papaya",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-papaya1-78761ca7cca1d4ea5a16938465205335-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Papaya. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182197565",
    "name": "Difusor Patio",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-patio1-1768e3a53818df921e16938465800853-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Patio. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182197696",
    "name": "Difusor Paula",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-paula1-64b29e5204234d088c16938466315116-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Paula. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182197859",
    "name": "Difusor Peras y Flores",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-peras-flores-e2f4f7f453d992692d17072503228507-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Peras y Flores. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182198004",
    "name": "Difusor Rocío",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-rocio1-c0be2371257134f41016938467469964-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Rocío. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182198121",
    "name": "Difusor Tokyo",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-tokyo1-cce99f2614ae8ab96416938467971729-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Tokyo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182198319",
    "name": "Difusor Uva",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-uva-08659603da8c42c2b617072503470940-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182198523",
    "name": "Difusor Vainilla",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 4500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-vainilla1-d4040568e6e2922c8316938469040941-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182198720",
    "name": "Difusor Verbena",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 4500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-verbena1-92e206adb0e74e8f0516938469493307-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Verbena. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182198887",
    "name": "Difusor Violetas",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 4500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-violeta1-d8e262a12566b1f39f16938469924919-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Violetas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182199102",
    "name": "Difusor Wanted",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 4500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusores-wanted-11-fc59bca25ff4c5cc3816938569918590-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Wanted. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182200848",
    "name": "Difusor Tropical",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 4500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusor-tropical1-05a73fe5899c7cba3616938478980387-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182214198",
    "name": "Difusor Premium Cookies &amp; Cream",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/coockies_cream-32d3e43ce348ff7ebd17086299759214-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Premium Cookies &amp; Cream. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182214326",
    "name": "Difusor Premium Canela de Ceylan",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-canela-de-ceylan-01-011-1cbbf384a9aad470b517086303072163-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Premium Canela de Ceylan. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182214412",
    "name": "Difusor Premium Caramel Jam",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-caramel-jam-01-012-61ad16473177706a3517086298494644-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor Premium Caramel Jam. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182214519",
    "name": "Difusor Premium Flores Blancas",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-flores-blancas-01-013-00d0c5bd12574c37b417086296993876-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Premium Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182214635",
    "name": "Difusor Premium Frutos Patagónicos",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-frutos-patagonicos-01-014-51da01b6b7a871c94717086298727336-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Premium Frutos Patagónicos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182214775",
    "name": "Difusor Premium Jazmín Bouquet",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-jazmin-bouquet-01-015-6f774dd32832a56d0e17086297667954-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Premium Jazmín Bouquet. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182214889",
    "name": "Difusor Premium Lavanda &amp; Romero",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-lavanda-y-romero-01-016-336f9b130196bd1e5517086298161275-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Premium Lavanda &amp; Romero. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182215003",
    "name": "Difusor Premium Lemon Peel",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-lemonpeel-01-017-9a58478c3c3f08b56a17086296663101-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Premium Lemon Peel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182215150",
    "name": "Difusor Premium Naranja &amp; Limón",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-naranja-limon-01-018-2a4a4bf9ae0860828a17086296427599-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Premium Naranja &amp; Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182215273",
    "name": "Difusor Premium Pétalos de Orquídeas",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-petalos-de-orquideas-01-019-d6ae3691929332ba8417086304069197-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Premium Pétalos de Orquídeas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182215387",
    "name": "Difusor Premium Sweet Baby",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-sweet-baby-01-0110-1c4b418dacd6337ce217086296057835-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Premium Sweet Baby. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182215555",
    "name": "Difusor Premium Vainilla Oriental",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-vainilla-oriental-01-0111-99977dbf29f7903cb417086299576847-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor Premium Vainilla Oriental. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182215719",
    "name": "Difusor Premium Vainilla &amp; Coco",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-premium-vainilla-y-coco-01-0112-e4d2c9da10526d814517086297198076-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor Premium Vainilla &amp; Coco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182215820",
    "name": "Difusor Premium Eucalipto &amp; Menta",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/eucalipto_menta-685114ad5f646101d917086300711548-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Premium Eucalipto &amp; Menta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182215925",
    "name": "Difusor Premium Geranio &amp; Frutos Tropicales",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/geranio_frutostropicales-4811dfc8871d8c8db017086303316813-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Premium Geranio &amp; Frutos Tropicales. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182216020",
    "name": "Difusor Premium Melocoton Blanco",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/melocotonblanco-62e2c45bee8fe6bcb917086301979340-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Premium Melocoton Blanco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182216160",
    "name": "Difusor Premium Moras &amp; Naranja",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/moras_naranja-78a12d85a503b5c10917086301021648-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Premium Moras &amp; Naranja. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182216273",
    "name": "Difusor Premium Bergamota &amp; Cedro",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusor-premium-bergamota-cedro-753e06eaf6503db3c017086300393765-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Premium Bergamota &amp; Cedro. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182216377",
    "name": "Difusor Premium Lima &amp; Pera",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusor-premium-lima-pera-6a08c95f3608c0cf8d17086302364017-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Premium Lima &amp; Pera. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182218665",
    "name": "Difusor Premium Manzana Verde &amp; Pepino",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusor-premium-manzana-verde-pepino-e37bfd6acd53c72bb617086303610542-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Premium Manzana Verde &amp; Pepino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182218781",
    "name": "Difusor Premium Pumpkin Cake",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-difusor-premium-pumpkin-cake-9ac9cda68d0c0a3d4917086302643502-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Premium Pumpkin Cake. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182223558",
    "name": "Difusor Premium Verbena Nature",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/verbenanature-5239a4b2930c6875ca17086301598610-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Premium Verbena Nature. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182224871",
    "name": "Equipo Analógico Con Toque Lateral",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aromatizadoranalogicocontoquelateral1-c83fa2b689dc9dd0b716938572698507-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Analógico Con Toque Lateral. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182225007",
    "name": "Equipo Analógico Con Toque Saphirus",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aromatizadoranalogicocontoquesaphirus1-ce9773ca9e291e95b316938573294819-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Analógico Con Toque Saphirus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Equipo Analógico Con Toque Saphirus.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182225119",
    "name": "Equipo Analógico White con toque lateral - Linea Deco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-dispensador-linea-deco-white1-abf3ccdf70dbed307a16938573868872-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Analógico White con toque lateral - Linea Deco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182225236",
    "name": "Equipo Analógico Red Blood con toque lateral - Linea Deco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-dispensador-linea-deco-red-blood1-2218b3e994ec3d831316938574373726-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Analógico Red Blood con toque lateral - Linea Deco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182225352",
    "name": "Equipo Analógico Black con toque lateral - Linea Deco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-dispensador-linea-deco-black1-2e7e79d9a82234deaf16938574867958-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Analógico Black con toque lateral - Linea Deco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182225472",
    "name": "Equipo Analógico Golden Sand con toque lateral - Linea Deco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-dispensador-linea-deco-golden-sand1-7d1bf40bf71a6d656d16938575439980-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Analógico Golden Sand con toque lateral - Linea Deco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182225582",
    "name": "Pack Premium Deco White",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-equipo-linea-white-golden-pack-11-173fb02179e08b473016938575874326-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Pack Premium Deco White. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182225715",
    "name": "Pack Premium Deco Black",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-equipo-linea-deco-black-pack-21-f6767a057c6d63e7ca16938576347739-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Pack Premium Deco Black. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182225857",
    "name": "Pack Premium Deco Golden",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-equipo-linea-deco-golden-pack-11-c34ddb4e2240993ab616938576998585-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Pack Premium Deco Golden. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182226000",
    "name": "Pack Premium Deco Red Blood",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-equipo-linea-deco-red-pack-11-0a66f99b84d2a7171e16938577593904-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Pack Premium Deco Red Blood. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182226178",
    "name": "Pack Premium",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/packpremium-copia1-b67407cc0e4c8778f416938578200384-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Pack Premium. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182284628",
    "name": "Home Spray Amapola &amp; Cerezo",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-amapola-y-cerezo-1cc115db18abdf041717086986601947-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Home Spray Amapola &amp; Cerezo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182284701",
    "name": "Home Spray Apple Champagne",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-apple-champagne-1929edb3e6cc3b3e3117086984174157-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Home Spray Apple Champagne. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182284750",
    "name": "Home Spray Breeze",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-breeze-02f9f879097a86dd4517086983646988-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Home Spray Breeze. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182284833",
    "name": "Home Spray Arándanos &amp; Canela",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-canela-arandanos-88b04f150fae9884a217086988402619-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Home Spray Arándanos &amp; Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182284882",
    "name": "Home Spray Citric Wood",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-citric-wood-430x4301-e1e63120916004689716939161395175-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Home Spray Citric Wood. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182284927",
    "name": "Home Spray Clean Cotton",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-clean-cotton-7f3a8bc1f98eee8b6e17086986828913-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Home Spray Clean Cotton. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182284978",
    "name": "Home Spray Clementina &amp; Flores Blancas",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-clementina-y-flores-blancas-d85bc1a16c99e45bae17086989102956-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Home Spray Clementina &amp; Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182285065",
    "name": "Home Spray Coco Maracuyá",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-coco-maracuya-064a3814bae1f429dc17086986173854-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Home Spray Coco Maracuyá. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Coco Maracuyá.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285097",
    "name": "Home Spray Fancy Dreams",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-fancy-dreams-f89f8bac59369cbd3f17086984655449-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Home Spray Fancy Dreams. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Fancy Dreams.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285138",
    "name": "Home Spray Flor de Loto",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-flor-de-loto-6c0b9cef96c03f086717086988934965-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Home Spray Flor de Loto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Flor de Loto.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285172",
    "name": "Home Spray Frambuesa &amp; Rosas",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-frambuesa-y-rosas-1-d93505b7b19a6c5faa17086984814574-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Home Spray Frambuesa &amp; Rosas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Frambuesa &amp; Rosas.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285217",
    "name": "Home Spray Fresias &amp; Bergamota",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-fresia-y-bergamota-6e53cd2778aebf9e6917086987575891-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Home Spray Fresias &amp; Bergamota. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Fresias &amp; Bergamota.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285261",
    "name": "Home Spray Grosellas &amp; Nectarina",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-grosellas-nectarinas-6eac632eea0020aae517086987745660-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Home Spray Grosellas &amp; Nectarina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Grosellas &amp; Nectarina.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285299",
    "name": "Home Spray Lima Limón",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-lima-limon-fd1ac8ad4ea94f72da17086983846476-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Home Spray Lima Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Lima Limón.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285423",
    "name": "Home Spray Lino &amp; Peonias",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-lino-y-peonias-a0a1465c92d749dc1e17086983980450-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Home Spray Lino &amp; Peonias. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Lino &amp; Peonias.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285472",
    "name": "Home Spray Mango Ananá",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-mango-anana-1069444505b8d6a4fa17086988071449-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Home Spray Mango Ananá. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Mango Ananá.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285570",
    "name": "Home Spray Mix Tropical",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-mix-tropical-93be24a7867604a08117086987910451-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Home Spray Mix Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Mix Tropical.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285640",
    "name": "Home Spray Mountain Water",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-mountain-water-159c741d5bcd953cc817086985013833-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Home Spray Mountain Water. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Mountain Water.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285788",
    "name": "Home Spray Naranja Pomelo",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-naranja-pomelo-ecec8821f4e8bfe44917086984326931-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Home Spray Naranja Pomelo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Naranja Pomelo.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285828",
    "name": "Home Spray Pomelo &amp; Menta",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-pomelo-menta-fa5d6eb3b66038c78917086985965921-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Home Spray Pomelo &amp; Menta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Pomelo &amp; Menta.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285868",
    "name": "Home Spray Sandía Pepino",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-sandia-pepino-8e4f37e5d49778e6ba17086984476524-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Home Spray Sandía Pepino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Sandía Pepino.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285921",
    "name": "Home Spray Sweet Flower",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-sweet-flowers-b19e51cc8d268c4ac717086987001908-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Home Spray Sweet Flower. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Sweet Flower.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182285970",
    "name": "Home Spray Vainilla Cream",
    "category": "textiles",
    "categoryLabel": "Home Spray Saphirus",
    "price": 4000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-home-spray-vanilla-cream-977f5e157ffe1ca6db17086988222640-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Home Spray Vainilla Cream. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Home Spray Vainilla Cream.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182297426",
    "name": "Lapicera Malibu",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bia00685-scaled-1-430x4301-ffd20d22206b04c95316939228200846-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Lapicera Malibu. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182297630",
    "name": "Lapicera Eco",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bia01257-scaled-1-430x4301-a2244c40aad7c7c84616939229335405-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Lapicera Eco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182309647",
    "name": "Llavero Colgante Corto",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bia01320-scaled-1-700x7001-58950d41a1e569440016939291999019-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Llavero Colgante Corto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182309747",
    "name": "Llavero Colgante Largo",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bia01376-scaled-11-179581cd63cc5c07db16939292623974-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Llavero Colgante Largo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182309872",
    "name": "Bolsas Ecologicas Azules",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bolsa-blanca-saphirus-430x4301-f9ac3fece33614f7f516939293145169-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Bolsas Ecologicas Azules. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182310164",
    "name": "Bolsas Ecologicas Naranjas",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bolsa-eco2-430x4301-6d4c89bca35920549416939294658647-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Bolsas Ecologicas Naranjas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182310249",
    "name": "Bandera Argentina Saphirus",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-bandera-430x4301-983c59865ceadd168416939295092697-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Bandera Argentina Saphirus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Bandera Argentina Saphirus.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182310343",
    "name": "Gorra Blue CAP",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-gorra-azul-430x4301-a099a81691cc9dff3116939295665428-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Gorra Blue CAP. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182310416",
    "name": "Gorra White CAP",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-gorra-blanca-430x4301-79084944ad88ec5a1316939296088313-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Gorra White CAP. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182311236",
    "name": "Aromatizador Mini Amour",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-amour-430x4301-7c82383eaa59c1325116939301158063-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Amour. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182311632",
    "name": "Aromatizador Mini Angel",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-angel-2fa21eb95b8dc737b817087004102528-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Angel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182311745",
    "name": "Aromatizador Mini Antitabaco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-antitabaco-d2ec90892f30f440cb17087009861685-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Antitabaco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182311881",
    "name": "Aromatizador Mini Bamboo",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-bamboo-4c957be0bc5107b97517087003828408-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182311994",
    "name": "Aromatizador Mini Bebé",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-bebe-72afe63600e18822b817087004524425-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Bebé. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182312070",
    "name": "Aromatizador Mini Bella",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-bella-ec71c9a9111694f9d017087003391890-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Bella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-182312244",
    "name": "Aromatizador Mini Bubblegum",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-bubblegum-b0b833273b851b62b517087017719251-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Bubblegum. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182312335",
    "name": "Aromatizador Mini Cereza Malbec",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-cereza-malbec-4b760cb9fe207b7e7017087017340560-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Cereza Malbec. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182312410",
    "name": "Aromatizador Mini Citrus",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-citrus-fffb70904eb567c9ff17087017023432-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aromatizador Mini Citrus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182312499",
    "name": "Aromatizador Mini Coco Vai",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-coco-vai-da0ab327b479237eb317087003688558-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aromatizador Mini Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182312594",
    "name": "Aromatizador Mini Cony",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-cony-974eb371586f736b8317087009227411-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aromatizador Mini Cony. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182312675",
    "name": "Aromatizador Mini Flores Blancas",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-flores-blancas-130a560d306b00b98d17087001658610-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aromatizador Mini Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182312761",
    "name": "Aromatizador Mini Flowers",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-flowers-f1aad165ac0db54b2317087012026099-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Flowers. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182312843",
    "name": "Aromatizador Mini Green",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-green-e466eddbf0350b99ab17087006660038-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Green. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313039",
    "name": "Aromatizador Mini Hawai",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-hawai-d727779f69d7db112517087004383533-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Hawai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313111",
    "name": "Aromatizador Mini Invicto",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-invicto-ab49d429d58508035217087016393854-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Invicto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313189",
    "name": "Aromatizador Mini Lavanda",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-lavanda-2be993aba9a6f961b617087005433830-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aromatizador Mini Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313313",
    "name": "Aromatizador Mini Limón",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-limon-cb72e73c17d01939ff17087016035982-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aromatizador Mini Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313413",
    "name": "Aromatizador Mini Linah",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-linah-d154c1d12e30da2fb017087015717524-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313521",
    "name": "Aromatizador Mini Lola",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-lola-e3584b652eb6cbb1ec17087005131208-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Lola. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313595",
    "name": "Aromatizador Mini Magnolia y Fresias",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-magnolia-fresias-cfbeb1119a11fff86817087015328813-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aromatizador Mini Magnolia y Fresias. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313690",
    "name": "Aromatizador Mini Male",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-male-160079c1225d26ddc917087003530517-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Male. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313788",
    "name": "Aromatizador Mini Marino",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-marino-272b3a000804001bbc17087004683446-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Marino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313890",
    "name": "Aromatizador Mini Mery",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-mery-22a1ac95e7bd05afda17087007285141-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Mery. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182313992",
    "name": "Aromatizador Mini Olympic",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-olympic-54065876cb87e36a6517087001460743-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Olympic. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314068",
    "name": "Aromatizador Mini One Million",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-one-million-1d474e4e7334c1fca017087006250934-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini One Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-182314142",
    "name": "Aromatizador Mini Oriente",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-oriente-3d8ff61d3b5d70197117087013970932-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Oriente. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314223",
    "name": "Aromatizador Mini Papaya",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-papaya-bb4254d92b1b952bef17087006498072-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Papaya. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314345",
    "name": "Aromatizador Mini Paula",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-paula-6e86eb9f2a35067fff17087013482462-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Paula. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314420",
    "name": "Aromatizador Mini Pitanga",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-pitanga-8808490f3b52435e5317087013020895-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Pitanga. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314484",
    "name": "Aromatizador Mini Rocío",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-rocio-988c1e57faa882ae6c17087003974881-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Rocío. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314559",
    "name": "Aromatizador Mini Tropical",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-tropical-44644e66552b0d03c217087009655046-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314638",
    "name": "Aromatizador Mini Uva",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-uva-267ec58b24729808a617087004222430-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314710",
    "name": "Aromatizador Mini Vainilla",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-vainilla-1d30ec3c6542bcbc5f17087012487406-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aromatizador Mini Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314787",
    "name": "Aromatizador Mini Verbena",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-verbena-3b0b9af134e4f92e7b17087007041260-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aromatizador Mini Verbena. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182314878",
    "name": "Aromatizador Mini Wanted",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-mini-wanted-9119c8d6019dfeaa7c17087006096298-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aromatizador Mini Wanted. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182345481",
    "name": "Route 66 Cítrico",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/citrus-route-430x4301-4b27ed63fe1a7f679d16939443012651-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Route 66 Cítrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182345664",
    "name": "Route 66 Frutos Rojos",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/frutosrojos-route-430x4301-a1d93239b5933a2a0316939443451296-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Route 66 Frutos Rojos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182345766",
    "name": "Route 66 Manzana",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/manzana-route-430x4301-ae8ffabc36f4e9af9f16939443850837-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Route 66 Manzana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182345912",
    "name": "Route 66 Marino",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/marino-route-430x4301-7ffd93dab91b8743f716939444360516-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Route 66 Marino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182346036",
    "name": "Route 66 Naranja",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/naranja-route-430x4301-c26a2f54bdc4cd8b8916939444783635-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Route 66 Naranja. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182346200",
    "name": "Route 66 Polo",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/polo-route-430x4301-a3c6c7d0d5fed874b016939445571546-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Route 66 Polo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182346310",
    "name": "Route 66 Naranja Frutilla",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-naranja-frutilla-route-430x4301-7a369d9b038376ae4216939446055524-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Route 66 Naranja Frutilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182347189",
    "name": "Route 66 Uva",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-uva-route-430x4301-c97c3a0e70cdbbab9416939450718303-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Route 66 Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182347281",
    "name": "Route 66 Tropical",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/tropical-route-430x4301-9f159ab52861c8836616939451065013-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Route 66 Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182347626",
    "name": "Route 66 Tutti Frutti",
    "category": "otros",
    "categoryLabel": "Route 66 Auto",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/tuttifrutti-route-430x4301-e78ede4647d8ebf72416939451899196-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Route 66 Tutti Frutti. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182351166",
    "name": "Sahumerios Amber",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-amber-430x4301-8e91e941d286be2f7016939462579188-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Amber. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Amber.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182351530",
    "name": "Sahumerios Cinnamon",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-cinnamon-430x4301-0844dfa24a44bf2ff916939463238984-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Cinnamon. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Cinnamon.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352002",
    "name": "Sahumerios Frankincense",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-frankincense-430x4301-60cd9a377c12da977a16939464252096-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Frankincense. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Frankincense.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352098",
    "name": "Sahumerios Musk",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-musk-430x4301-104243a21e736e5b0516939464878253-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Musk. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Musk.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352214",
    "name": "Sahumerios Nag Champa",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-nagchampa-430x4301-2445db44532e37d98416939465328999-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Nag Champa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Nag Champa.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352401",
    "name": "Sahumerios Patchouli",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-patchouli-430x4301-abbeb6285e29d9744716939466264570-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Patchouli. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Patchouli.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352505",
    "name": "Sahumerios Sándalo Madera",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-sandalwood-430x4301-d57c3bdfd5b718011316939466849015-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Sándalo Madera. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Sándalo Madera.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352614",
    "name": "Sahumerios Sweet Basil",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-sweetbasil-430x4301-2d8ae8f5ffb2eb862316939467253225-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Sweet Basil. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Sweet Basil.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352972",
    "name": "Sahumerios Vrindavan Flower",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-vrindavanflower-430x4301-12eaafa05f4c36e02116939468217872-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Vrindavan Flower. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Vrindavan Flower.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182353348",
    "name": "Alcohol Sanitizante 60 Ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/alcoholsanitizante60ml-430x4301-64021b0f236d0457e116939469152355-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Alcohol Sanitizante 60 Ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182353506",
    "name": "Alcohol Sanitizante 250 Ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/alcoholsanitizante250ml-430x4301-badf4c2a53c173b5ac16939469559686-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Alcohol Sanitizante 250 Ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182353666",
    "name": "Alcohol Sanitizante 500 Ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/alcoholsanitizante500ml-430x4301-f1be94cc7eb90f705116939469962673-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Alcohol Sanitizante 500 Ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182412882",
    "name": "Textil Adventure",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-adventure-d2e4f2b6839942103c17084533105742-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Adventure. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182412980",
    "name": "Textil Amour",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-amour-540b6b614e9591f63f17084526067484-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Amour. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182413084",
    "name": "Textil Angel",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-angel-430x4301-afdcb1e23dc057967c16940117963805-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Angel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182413220",
    "name": "Textil Antitabaco",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-antitabaco-cf70ac508ceec1840617084532415750-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Antitabaco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182413315",
    "name": "Textil Apolo",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-apolo-857fdbb28d2939f54b17084528059202-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Apolo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182413420",
    "name": "Textil Apple",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-apple-a3dd9bc3fe2081552017084528868826-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Apple. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182413918",
    "name": "Textil Frutos Patagónicos - Argentina",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-argentina-430x4301-88cb3f2a5998e1e59b16940121747925-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Frutos Patagónicos - Argentina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182414007",
    "name": "Textil Bad Man",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-bad-man-d429d6da1f2f00e4e717084535232704-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Bad Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182414118",
    "name": "Textil Bamboo",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-bamboo-430x4301-8a42b5b9348681787616940122814067-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182414210",
    "name": "Textil Beauty",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-beauty-91db9d900d0ca62dc217084530664528-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Beauty. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182414295",
    "name": "Textil Bebé",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-bebe-430x4301-84c6063cc3931bad9316940123883457-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Bebé. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182414443",
    "name": "Textil Bella",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-bella-d549decdd0f4d81bf717084529559818-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Bella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-182414549",
    "name": "Textil Blue",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-blue-ede2863f5f1985403517084526778823-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Blue. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182415204",
    "name": "Textil Bubblegum",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-bubblegum-430x4301-96337a0d739759538216940128258625-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Bubblegum. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182415290",
    "name": "Textil Cereza Malbec",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-cereza-malbec-25f2b6ebef479cea7f17084532731052-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Cereza Malbec. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182415402",
    "name": "Textil Citrus",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-citrus-1-ab8cfd3d4ad45188c617084525180626-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Citrus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182415503",
    "name": "Textil Coco Vai",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-coco-vai-430x4301-1593c73b18e9e6014716940129759584-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Textil Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182415606",
    "name": "Textil Cony",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-cony-430x4301-7e4ccc953e03d2c31b16940130233223-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Cony. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182415765",
    "name": "Textil Cristóbal",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-cristobal-3c93eea8c1ef14b43e17084529404970-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Cristóbal. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182415899",
    "name": "Textil Daniel",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-daniel-12e521865d01de76d817084526926575-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Daniel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182416068",
    "name": "Textil Due",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-due-430x4301-09b90ade07a8a22e3a16940132238622-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Due. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182416209",
    "name": "Textil Duvet",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-duvet-430x4301-6de105e5927cd241ab16940132879554-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Duvet. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182416737",
    "name": "Textil Etiqueta",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-etiqueta-e57acec9d353a448e717084525854152-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Etiqueta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182417477",
    "name": "Textil Faren",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-faren-ce7417af1d8afeea1a17084527116848-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Faren. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182417604",
    "name": "Textil Flores Blancas",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-flores-blancas-430x4301-d3d85218c9fbd81a5f16940140165765-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182417944",
    "name": "Textil Flowers",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-flowers-1e90653600c49478b317084528213378-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Flowers. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182418176",
    "name": "Textil Frutilla",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-frutilla-430x4301-64613397fb3408425816940143055966-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Frutilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419065",
    "name": "Textil Ghost",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-ghost-430x4301-ab941434232f32e17b16940146448285-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Ghost. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419166",
    "name": "Textil Green",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-green-430x4301-7426dfb78c6b0fb95016940146900417-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Green. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419263",
    "name": "Textil Guaraná",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-guarana-1bcbe1d3a74341a0b717084526583716-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Guaraná. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419327",
    "name": "Textil Hawai",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-hawai-430x4301-3640e2d564cf5a276316940147955106-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Hawai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419416",
    "name": "Textil Indiana",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-indiana-6b2b4f6764cda15a0917084524917348-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Indiana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419682",
    "name": "Textil Invicto",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-invicto-b8b8722c784594df9617084528523825-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Invicto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419757",
    "name": "Textil Jazmín",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-jazmin-430x4301-5a8437632a7900223c16940149941590-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Jazmín. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419872",
    "name": "Textil Lady",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-lady-f81a0cb4b34a4931ff17084527892345-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Lady. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182419944",
    "name": "Textil Lavanda",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-lavanda-430x4301-e13d603cabc56add5c16940150967643-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420046",
    "name": "Textil Lilas",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-lilas-1e7b29f65f63d1fd9e17084529707800-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Lilas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420109",
    "name": "Textil Limón",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-limon-430x4301-971aca45d50ac1216516940151904201-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420197",
    "name": "Textil Limón Dulce y Vainilla",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-limon-dulce-y-vainilla-d209a8c7c94b94ede317084532037712-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Limón Dulce y Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420268",
    "name": "Textil Linah",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-linah-430x4301-e72131f74e58fd416816940152889617-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420316",
    "name": "Textil Lola",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-lola-430x4301-64e25da82f0f43c72716940153291603-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Lola. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420402",
    "name": "Textil Lucy",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-lucy-0899290677c885787b17084531479056-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Lucy. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420474",
    "name": "Textil Magnolia y Fresias",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-magnolia-y-fresias-430x4301-992ace718b3183121716940154409544-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Magnolia y Fresias. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420565",
    "name": "Textil Male",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-male-9bb20a18c52e5abd4317084531633115-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Male. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420684",
    "name": "Textil Man",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-man-1-272ab556c8b65f3f8217084528718749-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420759",
    "name": "Textil Maracuyá",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-maracuya-430x4301-fe5a87a301830a71b216940156064895-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Maracuyá. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420854",
    "name": "Textil Marino",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-marino-743644fd03ad67791d17084531062291-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Marino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182420935",
    "name": "Textil Mery",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-mery-430x4301-a49a55f24eb70ff80f16940157010814-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Mery. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182421047",
    "name": "Textil Naranja Pimienta",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-naranja-pimienta-ef5cc478fb28e68cbb17084529880023-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Naranja Pimienta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182421135",
    "name": "Textil New York",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-new-york-1ca94af406d8c11fbc17084531818136-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil New York. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182421236",
    "name": "Textil Nina",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-nina-1c2a0b9d1acd426c9617084527679928-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Nina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182432328",
    "name": "Textil Olympic",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-olympic-c8bd026fee41e81e8217084531218222-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Olympic. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182432453",
    "name": "Textil One Million",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-one-million-6ae5045e87ef6d61a217084527543993-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil One Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-182432556",
    "name": "Textil Opium",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-opium-430x4301-d17b5261c1acaed23116940213681470-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Opium. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182432656",
    "name": "Textil Oriente",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-oriente-1446e7059208b0c93817084530876510-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Oriente. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182432767",
    "name": "Textil Palace",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-palace-81ac0f4f5a8e61a26c17084532210838-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Palace. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182432919",
    "name": "Textil Papaya",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-papaya-430x4301-f34071b49422a29c7f16940215360330-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Papaya. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182432999",
    "name": "Textil Patio",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-patio-9a831b2dcdfb06d65517084526216537-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Patio. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182433104",
    "name": "Textil Paula",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-paula-7a9a8a58ef88eb619417084529085231-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Paula. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182434684",
    "name": "Textil Pitanga",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-pitanga-2af1f93216dcaceb4c17084529253951-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Pitanga. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182435222",
    "name": "Textil Polo",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-polo-47e0bc6a17ea5f370817084528358260-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Polo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182435373",
    "name": "Textil Pomelo Rosado",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-pomelo-rosado-fcbcbfd3a46f61cb2a17084536010647-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Pomelo Rosado. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182435522",
    "name": "Textil Rocío",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-rocio-430x4301-70c2c3110579b8a28d16940226717840-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Rocío. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182435635",
    "name": "Textil Rosas",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-rosas-f8852fa148561cff3517084525429354-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Rosas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182435781",
    "name": "Textil Teakwood",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-taekwood-430x4301-032c10cd97c634e66116940227701054-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Teakwood. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182436052",
    "name": "Textil Tokyo",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-tokyo-d624139ed73e5de11817084527322321-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Tokyo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182436163",
    "name": "Textil Tropical",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-tropical-430x4301-bd895db216a850afff16940229282032-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182436297",
    "name": "Textil Uva",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-uva-430x4301-a9a24ecc368b18b0a516940229591639-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182436422",
    "name": "Textil Vainilla",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-vainilla-430x4301-3ac2316e20d3c20af916940230060519-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Textil Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182436561",
    "name": "Textil Verbena",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-verbena-430x4301-098152a546da74170416940230567591-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Verbena. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182436690",
    "name": "Textil Violetas",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-violetas-dbe8e1a680b20aba3a17084525644542-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Violetas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182436807",
    "name": "Textil Wanted",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-wanted-47f5ec6c31105cdad317084530049045-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Wanted. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182599574",
    "name": "Aceite para Hornillos Amber",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-amber-430x4301-e28d5199d1cc07be8216941785094171-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Amber. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Amber.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182599640",
    "name": "Aceite para Hornillos Bamboo",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-bamboo-430x4301-e3f0c5b546cc5e732816941785530720-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Bamboo.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182599684",
    "name": "Aceite para Hornillos Cinnamon",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-cinnamon-430x4301-9e9ba01142e76dc59b16941785995948-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Cinnamon. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Cinnamon.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182599734",
    "name": "Aceite para Hornillos Citronella",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-citronella-430x4301-66c64288dfc9b1adaa16941786524255-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Citronella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Citronella.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182599847",
    "name": "Aceite para Hornillos Coco Vai",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-cocovai-430x4301-d67bbf9c5af552a5e116941787598230-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Coco Vai.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182600744",
    "name": "Aceite para Hornillos Eucaliptus",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-eucaliptus-430x4301-458f7e74ab3f5b5d1a16941795563685-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Eucaliptus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Eucaliptus.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182600791",
    "name": "Aceite para Hornillos Flores Blancas",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-flores-blancas-430x4301-3884de4e511b9595c216941796028754-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Flores Blancas.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601102",
    "name": "Aceite para Hornillos Green",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-green-430x43011-55a68d7537544fdd8616941797692662-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Green. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Green.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601204",
    "name": "Aceite para Hornillos Incienso",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-incieso-430x4301-3026b24cc20f8cd1e116941798368244-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Incienso. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Incienso.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601266",
    "name": "Aceite para Hornillos Jazmín",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-jazmin-430x4301-ce9ddb1f4454fe8c2816941798891300-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Jazmín. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Jazmín.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601318",
    "name": "Aceite para Hornillos Lavanda",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-lavanda-430x4301-b86b5c0118cb07d07316941799356247-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Lavanda.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601374",
    "name": "Aceite para Hornillos Limón",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-limon-430x4301-50fd79e6bac5452ebd16941799800597-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Limón.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601429",
    "name": "Aceite para Hornillos Linah",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-linah-430x4301-bb7c293ab8824f4adb16941800195735-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Linah.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601491",
    "name": "Aceite para Hornillos Manzana Canela",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-manzana-canela-430x4301-57919fb70ad3e1570816941800630166-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Manzana Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Manzana Canela.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601536",
    "name": "Aceite para Hornillos Miel y Limón",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-miel-y-limon-430x4301-905e3f7ee80fb4404116941801080879-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Miel y Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Miel y Limón.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601596",
    "name": "Aceite para Hornillos Mirra",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-mirra-430x4301-c9a374221167f6b5c616941801504979-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Mirra. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Mirra.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182601656",
    "name": "Aceite para Hornillos Musk",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-musk-430x4301-bec4fb490f1002722e16941801964709-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Musk. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Musk.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182604096",
    "name": "Aceite para Hornillos Nag Champa",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-nag-champa-430x4301-3c05dacf4fda923cfc16941816123428-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Nag Champa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Nag Champa.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182604189",
    "name": "Aceite para Hornillos Naranja Pimienta",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-naranja-pimienta-430x4301-5b1b97c5ce85247b0516941816750326-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Naranja Pimienta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Naranja Pimienta.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182604250",
    "name": "Aceite para Hornillos New Delhi",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-new-delhi-430x4301-1becfeac7ed7dec24016941817249798-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos New Delhi. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos New Delhi.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182604318",
    "name": "Aceite para Hornillos Orange",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-orange-430x4301-152e1a8f710d3144a716941817764476-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Orange. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Orange.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182604388",
    "name": "Aceite para Hornillos Oriente",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-aceite-esencial-oriente-430x4301-90ded547a18b4a9b3516941818182970-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Oriente. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Oriente.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-187500527",
    "name": "Sensaciones Citronella",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/citronella-individual-ce739116bb4ea9814816977242763504-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Sensaciones Citronella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187500777",
    "name": "Sensaciones Manzana Canela",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/manzana-canela-individual-a5c31e6932c71954aa16977243773524-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Sensaciones Manzana Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187501069",
    "name": "Sensaciones Aqua Rosé",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sensaciones-aquarose-ced25ed9be13d4e4d1169772445105251-4c749d8e1ad5fc9d4116977244841090-50-0.jpg",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Sensaciones Aqua Rosé. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187505132",
    "name": "Sensaciones Floral",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sensaciones-floral-d25c51940b596bab0a16977261115872-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Sensaciones Floral. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187505455",
    "name": "Sensaciones Brisa Marina",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sensaciones-brisamarina-f9b2432a0ece61fb4516977262842652-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Sensaciones Brisa Marina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187505718",
    "name": "Sensaciones Lavanda",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sensaciones-lavanda-5e4b08ed4116a3cca716977263753040-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Sensaciones Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187506138",
    "name": "Sensaciones Cítrico",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sensaciones-citrico-f2eea7049b9513477f16977265607424-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Sensaciones Cítrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187875028",
    "name": "Tarjeta Aromática Cereza Malbec",
    "category": "otros",
    "categoryLabel": "Tarjetas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/cereza-malbec-0dbcdcc79f8bff2a24169806654761481-baec71653bd706483216980666145441-50-0.png",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Tarjeta Aromática Cereza Malbec. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187875240",
    "name": "Tarjeta Aromática Lavanda y Manzanilla",
    "category": "otros",
    "categoryLabel": "Tarjetas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/lavanda-y-manzanilla-5f4000671bce889d3416980666924179-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Tarjeta Aromática Lavanda y Manzanilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187875479",
    "name": "Tarjeta Aromatica Lima y Menta",
    "category": "otros",
    "categoryLabel": "Tarjetas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/lima-y-menta-5debc8f09769d3938416980668281798-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Tarjeta Aromatica Lima y Menta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187876352",
    "name": "Tarjeta Aromática Magnolia y Vainilla",
    "category": "otros",
    "categoryLabel": "Tarjetas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/magnolia-y-vainilla-33e453b3a84c16e8d2169806740530511-fcd324337219bd692016980675902839-50-0.png",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Tarjeta Aromática Magnolia y Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187878779",
    "name": "Tarjeta Aromática Rosas y Neroli",
    "category": "otros",
    "categoryLabel": "Tarjetas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/rosas-y-neroli-5bc15d9a3b8f0202cf16980687282938-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Tarjeta Aromática Rosas y Neroli. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187878855",
    "name": "Tarjeta Aromática Frutos Tropicales",
    "category": "otros",
    "categoryLabel": "Tarjetas Aromáticas",
    "price": 1500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/frutos-tropicales-562f2b5f29b7b5869716980687806270-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Tarjeta Aromática Frutos Tropicales. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187879243",
    "name": "Hornillo Eléctrico",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/hornillo-65e5a55d4e92a7721316980689751474-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Hornillo Eléctrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Hornillo Eléctrico.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-187879824",
    "name": "Aerosol Ambar Tokyo",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aerosol_ambar_tokyo-web-cf94befdea80dcad3116980693154974-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Tokyo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187879980",
    "name": "Aerosol Ambar Amour",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/amour-latas-ambar-ca825f03577afa98bf16980693801718-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Amour. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187880147",
    "name": "Aerosol Ambar Bamboo",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bamboo-latas-ambar-a242aa4cd99fe165ae16980694740290-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187880289",
    "name": "Aerosol Ambar Bebé",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bebe-latas-ambar-a67b1f464ee8bc171316980695261082-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Bebé. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187880382",
    "name": "Aerosol Ambar Bubblegum",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bubblegum-latas-ambar-f91bfda2814c0d34cf169806957309901-59c85cb365a3eae2ea16980697550264-50-0.png",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Ambar Bubblegum. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187880558",
    "name": "Aerosol Ambar Citrus",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/citrus-latas-ambar-20fd101e4a30f6dda916980696159428-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Ambar Citrus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187880677",
    "name": "Aerosol Ambar Coco Vai",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/cocovai-latas-ambar-9db3f248483d2859f816980696902789-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aerosol Ambar Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187881357",
    "name": "Aerosol Ambar Cony",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/cony-latas-ambar-57b64cad581a989dba16980699323292-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Ambar Cony. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187881450",
    "name": "Aerosol Ambar Daniel",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/daniel-latas-ambar-3f79fa2e112ae93a6116980700780616-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Daniel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187881569",
    "name": "Aerosol Ambar Flores Blancas",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/floresblancas-latas-ambar-ce8b35ffeed93dccc716980701292184-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Ambar Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187881744",
    "name": "Aerosol Ambar Flowers",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/flowers-latas-ambar-b4d9b6ea499dfd8dbc16980701728490-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Flowers. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187881924",
    "name": "Aerosol Ambar Indiana",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/indiana-latas-ambar-ec69bc89d0f8516b1c169807025797871-ddf571d82ac7159cbc16980702994108-50-0.png",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Indiana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187882088",
    "name": "Aerosol Ambar Invicto",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/invicto-latas-ambar-e112dcba321032790c16980703110044-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Invicto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187882223",
    "name": "Aerosol Ambar Jazmín",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jazmin-latas-ambar-e5fdfac8a9eb202dd416980703587851-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Ambar Jazmín. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187882364",
    "name": "Aerosol Ambar Lavanda",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/lavanda-latas-ambar-7c72e9fdeb17175d6916980704147124-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Ambar Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187882509",
    "name": "Aerosol Ambar Limón",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/limon-latas-ambar-ebe697b3bcc7076eb516980704631181-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aerosol Ambar Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187883963",
    "name": "Aerosol Ambar Linah",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/linah-latas-ambar-0e606594067636c8e316980705116210-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187888402",
    "name": "Aerosol Ambar Lola",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/lola-latas-ambar-edb20cc4fa1ed01b6716980727234174-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Lola. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187892129",
    "name": "Aerosol Ambar Mery",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mery-latas-ambar-6e99b7bc8462067882169807473216751-cddde170690b667f0a16980747712502-50-0.png",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Mery. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187892778",
    "name": "Aerosol Ambar Orange",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/orange-latas-ambar-59c5aea8ed49b6c8ce16980747837999-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Orange. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187892851",
    "name": "Aerosol Ambar Papaya",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/papaya-latas-ambar-545123627b9b240e1a16980750883983-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Papaya. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187892933",
    "name": "Aerosol Ambar Patio",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/patio-latas-ambar-817a38182db3b0dcd616980751408127-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Patio. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187893903",
    "name": "Aerosol Ambar Rocío",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/rocio-latas-ambar-3c5442bb8234cf400516980757422704-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Rocío. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187893978",
    "name": "Aerosol Ambar Uva",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/uva-latas-ambar-f3d8797be866fa2db4169807579042011-efe42fd8e6b2f3da1a16980758240758-50-0.png",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Ambar Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187894148",
    "name": "Aerosol Ambar Antitabaco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/antitabaco-latas-ambar-d149262613c293e6a516980761517945-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aerosol Ambar Antitabaco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187894977",
    "name": "Aerosol Ambar Magnolia y Fresias",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/magnoliayfresias-latas-ambar-2-e8b0c21850098386fd17006650179026-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Ambar Magnolia y Fresias. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187895323",
    "name": "Aerosol Ambar Hawai",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/hawai-latas-ambar-272127abe149b94e4517006640513152-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Ambar Hawai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187895549",
    "name": "Aerosol Ambar Tropical",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/tropical-latas-ambar-4a9daf3bf3c91817df17006641348566-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Ambar Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187895845",
    "name": "Aerosol Ambar Vainilla",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/vainilla-latas-ambar-46fdec927497ff913b17006641740806-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Aerosol Ambar Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187896372",
    "name": "Textil Ambar Nina",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/nina-ec4b74d9ced228ba9216980766727874-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Nina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187898646",
    "name": "Textil Ambar Olympic",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/olympic-090e0e4225151293df16980779818195-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Olympic. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187898985",
    "name": "Textil Ambar One Million",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/onemillon-a09eb17804836ff542169807817157131-0626fb441d7d76e5b416980782468779-50-0.png",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar One Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-187899274",
    "name": "Textil Ambar Papaya",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/papaya-3a3034e7f69769114816980782733738-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Papaya. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187899664",
    "name": "Textil Ambar Paula",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/paula-b4250d4fe5950fb91a16980785070658-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Paula. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187899764",
    "name": "Textil Ambar Rocío",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/rocio-6cf2e856e48901adb9169807857007581-a56b49603703c1b27016980786714254-50-0.png",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Rocío. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187899877",
    "name": "Textil Ambar Tropical",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/tropical-a71235e64669c9d31b16980786270113-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Ambar Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187899976",
    "name": "Textil Ambar Uva",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/uva-2cc1e55c3ad2592b8116980786928812-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Ambar Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187900094",
    "name": "Textil Ambar Vainilla",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/vainilla-4159e346f55105eacb16980787370406-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Textil Ambar Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187900185",
    "name": "Textil Ambar Wanted",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/wanted-77ab4fbb968acac3b5169807878119611-dac0a7345049e8ed5d16980789864834-50-0.png",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Wanted. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187900943",
    "name": "Textil Ambar Amour",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/amour-b402507c99b52b294c16980788779877-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Amour. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187901048",
    "name": "Textil Ambar Angel",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/angel-066dde7ff0b730f45b16980792500847-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Angel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187901431",
    "name": "Textil Ambar Bamboo",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bamboo-fc4c35f05739f932b916980794560017-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187902922",
    "name": "Textil Ambar Bebé",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bebe-96b575a45ea5f8067f16980798994706-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Bebé. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187903115",
    "name": "Textil Ambar Bella",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bella-162b2960ffd974c0ff16980799456085-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Bella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-187903587",
    "name": "Textil Ambar Bubblegum",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bublegum-4822ab315452c770b016980800563257-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Ambar Bubblegum. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187929170",
    "name": "Textil Ambar Coco Vai",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/cocovai-4e6e8ce4fa75d8ce9016980802418265-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Textil Ambar Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187929317",
    "name": "Textil Ambar Cony",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/coni-870d37c34bdf2c87c6169808890621461-d453cdc346d2b3be1a16980889565546-50-0.png",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Ambar Cony. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187929418",
    "name": "Textil Ambar Flores Blancas",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/floresblancas-2fc616262f49c94fce169808895786351-2e420103670ef6012a16980890105215-50-0.png",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Ambar Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187929533",
    "name": "Textil Ambar Flowers",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/flowers-0ad755f99e1901067016980890023412-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Flowers. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187929659",
    "name": "Textil Ambar Green",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/green-5aff590ebe8b55046916980890481049-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Green. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187933102",
    "name": "Textil Ambar Hawai",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/hawai-99bad2913815752672169808909805551-38d32069bc329c4cac16980904061634-50-0.png",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Textil Ambar Hawai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187933296",
    "name": "Textil Ambar Invicto",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/invicto-95ec056fd6f66cd63e16980904130966-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Invicto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187933974",
    "name": "Textil Ambar Jazmín",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jazmin-d861770881d6f6d72316980904540759-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Ambar Jazmín. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187934217",
    "name": "Textil Ambar Lavanda",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/lavanda-981f8af20c048817a216980907746972-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Ambar Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187934788",
    "name": "Textil Ambar Limón",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/limon-138994fe26151c22d416980908436235-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Ambar Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187934886",
    "name": "Textil Ambar Linah",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/linah-b6f2e7f8f8c1c4018616980910037288-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187935121",
    "name": "Textil Ambar Lola",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/lola-1dffb4426ba3daa1fa16980910831844-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Lola. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187935359",
    "name": "Textil Ambar Magnolia y Fresias",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/magnoliayfresias-f5505107e4078eed8216980911855484-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Ambar Magnolia y Fresias. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187935490",
    "name": "Textil Ambar Mery",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mery-5eb232d0e66ee794a716980912482463-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Textil Ambar Mery. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188129854",
    "name": "Perfume Mini 517 - Idole",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-517-idol-60d0fdb1ed74a13a8216981781196970-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 517 - Idole. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188405635",
    "name": "Perfume Mini 516 - Black Opium",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-516-blk-op-1-64dc96dce77359b25216983275106784-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 516 - Black Opium. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188405767",
    "name": "Perfume Mini 201 - CH Classic",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-201-chc-5d6c36d22d06f19a44169832757914581-e67644de153580aa3a16983276271941-50-0.jpg",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 201 - CH Classic. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188405890",
    "name": "Perfume Mini 202 - Cool Water",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-202-cwt-d8d2f33b1a0694daff16983276399817-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 202 - Cool Water. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188409255",
    "name": "Perfume Mini 203 - Fahrenheit",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-203-fht-f4983899ccb030f31916983287590769-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 203 - Fahrenheit. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188409415",
    "name": "Perfume Mini 204 - Invictus",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-204-inv-1-c7a80e51912b3acf2616983291063042-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 204 - Invictus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188409573",
    "name": "Perfume Mini 205 - One Million",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-205-oml-6152a943beb82c4df516983291602855-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 205 - One Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-188409778",
    "name": "Perfume Mini 501 - CK One",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-501-ock-1-13a1ac2d54025101f616983292122908-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 501 - CK One. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188409919",
    "name": "Perfume Mini 502 - Good Girl",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-502-gdg-88436545affce0431316983292936938-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 502 - Good Girl. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Almendra, café, bergamota y limón.",
      "corazon": "Nardo, jazmín sambac, flor de azahar, raíz de lirio y rosa de Bulgaria.",
      "fondo": "Habal tonka, cacao, vainilla, praliné, sándalo, ámbar y almizcle."
    }
  },
  {
    "id": "sheru-188410084",
    "name": "Perfume Mini 503 - Red Door",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-503-rdr-2281e8ef26256e7ad716983293469958-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 503 - Red Door. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188410268",
    "name": "Perfume Mini 504 - Olympea",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-504-olp-7b2b39de0d112ce752169832940215941-778a014007049912ee16983294741535-50-0.jpg",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 504 - Olympea. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Jazmín de agua, mandarina verde y flor de jengibre.",
      "corazon": "Vainilla salada y acordes marinos.",
      "fondo": "Ámbar gris, madera de cachemira y sándalo."
    }
  },
  {
    "id": "sheru-188410408",
    "name": "Perfume Mini 505 - Light Blue Fem",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-505-lbf-1775b718a248985d39169832946945331-21792a98c27a68f84a16983295250336-50-0.jpg",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 505 - Light Blue Fem. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188410537",
    "name": "Perfume Mini 506 - Lady Million",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-506-ldm-10ee550ed83772e20e16983295185279-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 506 - Lady Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-188410686",
    "name": "Perfume Mini 507 - La Vie est Belle",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-507-vdb-7a1a6ab288b4beaab616983295746785-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 507 - La Vie est Belle. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-188410822",
    "name": "Perfume Mini 509 - Flower",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-509-flw-5b33450179a2e105a316983296338269-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 509 - Flower. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188410953",
    "name": "Perfume Mini 207 - Wanted",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-207-wtd-130c6167d9e65afeec16983296905282-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 207 - Wanted. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188411149",
    "name": "Perfume Mini 206 - Polo Classic",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-206-plo-94cf50b2348ea1d2ce16983297418048-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 206 - Polo Classic. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188416927",
    "name": "Perfume Mini 511 - Amor Amor",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-511-amr-c07c81ca22916bd60a16983319432225-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 511 - Amor Amor. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188417082",
    "name": "Perfume Mini 512 - 212",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-512-c212-1-dac71aa3481af5240616983321991810-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 512 - 212. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188417188",
    "name": "Perfume Mini 510 - Chanel Nº5",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-510-ch5-1-4df36f8fcb7964826016983322655215-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 510 - Chanel Nº5. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188417281",
    "name": "Perfume Mini 513 - SI",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-513-si-2f32aa601e9eaea99b169833231603851-dc8ec6d0003d38802216983323554009-50-0.jpg",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 513 - SI. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188417356",
    "name": "Perfume Mini 514 - Bella",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-514-bella-1-2df94316eeb789ea7316983323634420-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 514 - Bella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-188425249",
    "name": "Perfume Mini 208 - Le Male",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-208-l-male-1-358b7135aa48a03cd416983354976115-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 208 - Le Male. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188425420",
    "name": "Perfume Mini 515 - Pure XS Fem",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-515-pxs-1-35c248ac5ac8b7969d16983356443921-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 515 - Pure XS Fem. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188425561",
    "name": "Perfume Mini 209 - Pure XS Men",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-209-pxs-7f0b4f5719c9426e8416983357274250-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 209 - Pure XS Men. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188426418",
    "name": "Perfume Mini 210 - Bad Boy",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-210-bd-boy-1-9de44360927edcaa0816983360208721-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 210 - Bad Boy. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188553054",
    "name": "Perfume 201 - CH Classic",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-201-chc-e7be87dd38966fe71d16984094451115-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 201 - CH Classic. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188553110",
    "name": "Perfume 202 - Cool Water",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-202-cwt-89d71c880910048ec716984095445289-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 202 - Cool Water. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188553178",
    "name": "Perfume 501 - CK One",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-501-ock-7a043ccef3e66e68a816984095998147-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 501 - CK One. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188553229",
    "name": "Perfume 502 - Good Girl",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-502-gdg-18090fca475d537eea16984096641930-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 502 - Good Girl. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Almendra, café, bergamota y limón.",
      "corazon": "Nardo, jazmín sambac, flor de azahar, raíz de lirio y rosa de Bulgaria.",
      "fondo": "Habal tonka, cacao, vainilla, praliné, sándalo, ámbar y almizcle."
    }
  },
  {
    "id": "sheru-188553307",
    "name": "Perfume 503 - Red Door",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-503-rdr-2924d781aa0c2887c2169840971607971-8a459707740bd087bf16984097684159-50-0.jpg",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 503 - Red Door. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188553475",
    "name": "Perfume 505 - Light Blue Fem",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-505-lbf-eee94d8400e711c31a16984097727600-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 505 - Light Blue Fem. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188553565",
    "name": "Perfume 506 - Lady Million",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-506-ldm-dca60fb92386b4096016984098262119-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 506 - Lady Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-188553637",
    "name": "Perfume 511 - Amor Amor",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-511-amr-7f6e87c1035a25c8e316984098782030-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 511 - Amor Amor. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188553699",
    "name": "Perfume 512 - 212",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-512-c212-f1c47a80f0879dd44916984099397017-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 512 - 212. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188554175",
    "name": "Perfume 510 - Chanel Nº5",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-510-ch5-6dc7e33c2dde9c363416984100515835-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 510 - Chanel Nº5. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188554241",
    "name": "Perfume 514 - Bella",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-514-bella-9bcc6d169db99034dd16984103772973-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 514 - Bella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-188554547",
    "name": "Perfume 208 - Le Male",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-208-lmale-cba64c3b8c74dd82f916984104359929-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 208 - Le Male. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188554620",
    "name": "Perfume 211 - Y",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/211-y-1200x1200-tienda-9085611f819878324e16984104869404-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 211 - Y. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188554687",
    "name": "Perfume 516 - Black Opium",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 12000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/516-blkop-1200x1200-tienda-d5dd29e1b913768e8a16984105343284-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 516 - Black Opium. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188554997",
    "name": "Body Splash Flowers",
    "category": "otros",
    "categoryLabel": "Body Splash Milano",
    "price": 6500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/flowers-body-splash-c0d887e1fcaf8d399e16984107606916-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Body Splash Flowers. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188555062",
    "name": "Body Splash Miami Summer",
    "category": "otros",
    "categoryLabel": "Body Splash Milano",
    "price": 6500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/miamisummer-body-splash-1e67d03b44d4d16a5f16984108151138-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Body Splash Miami Summer. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188555121",
    "name": "Body Splash Romantic Venice",
    "category": "otros",
    "categoryLabel": "Body Splash Milano",
    "price": 6500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/romanticvenice-body-splash-7f150dd89b612db27316984108611689-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Body Splash Romantic Venice. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188555211",
    "name": "Body Splash Pure Seduction",
    "category": "otros",
    "categoryLabel": "Body Splash Milano",
    "price": 6500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/pureseduction-body-splash-2f3193dc5a929a2eb316984109421888-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Body Splash Pure Seduction. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188555270",
    "name": "Body Splash Funny Girl",
    "category": "otros",
    "categoryLabel": "Body Splash Milano",
    "price": 6500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/funnygirl-body-splash-fece060b761e9d0afe16984109899309-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Body Splash Funny Girl. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188555375",
    "name": "Body Splash Captivant",
    "category": "otros",
    "categoryLabel": "Body Splash Milano",
    "price": 6500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/captivant-body-splash-ba0faf4f1062da707b16984110387963-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Body Splash Captivant. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188556616",
    "name": "Jabón Líquido Cremoso",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jabon-cremoso-2-39f6c73fcd475dfe5716984115074409-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Jabón Líquido Cremoso. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188556682",
    "name": "Jabón Líquido Manzana",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jabon-manzana-2-85725ec0396a3dae6d16984119976516-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Jabón Líquido Manzana. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188556751",
    "name": "Jabón Líquido Coco",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jabon-coco-2-25df2310e8b37b32a916984120500523-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Jabón Líquido Coco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188557059",
    "name": "Jabón Líquido Relax",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jabon-relax-2-1-bcbc0f33f2650f0be616984120943986-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Jabón Líquido Relax. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188558077",
    "name": "Jabón Líquido Cítrico",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jabon-citrico-2-5d7eb769abf2e812f516984121454241-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Jabón Líquido Cítrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188558147",
    "name": "Jabón Líquido Damasco",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jabon-damasco-2-dd40b3ee2193b27e3016984128157455-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Jabón Líquido Damasco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188558195",
    "name": "Jabón Líquido Cereza Malbec",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jl-cereza-malbec-1-92affd9b93d3a4459c16984128541784-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Jabón Líquido Cereza Malbec. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-188558249",
    "name": "Jabón Líquido Pera y Palta",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/jl-pera-y-palta-1-a553a4c18ca23f081416984128852204-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Jabón Líquido Pera y Palta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-190540003",
    "name": "Textil Pétalos de Orquídeas",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textiles-petalos-de-orquideas-f48cbb46301adf506916997147363256-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Pétalos de Orquídeas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-190540471",
    "name": "Textil Flores Silvestres",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textiles-flores-silvestres-ac4896e34fa5cfaba216997161768754-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Flores Silvestres. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-190541223",
    "name": "Textil Sándalo y Violetas",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textiles-sandalos-y-violetas-eac3ee57688ad6659216997164078743-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Sándalo y Violetas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191605708",
    "name": "Aceite para Hornillos Verbena",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/verbena-1200x1200-1-20cbc49d4af33ddb0417005785501942-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Verbena. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Verbena.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191605785",
    "name": "Aceite para Hornillos White Sage",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/white-sage-1200x1200-1-1a8d330111c4ce7e2017005785846519-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos White Sage. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos White Sage.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191605865",
    "name": "Aceite para Hornillos Albahaca y Canela",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/albahaca-y-canela-1200x1200-1-3c2e37747a37893f7317005786263967-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Albahaca y Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Albahaca y Canela.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191605984",
    "name": "Aceite para Hornillos Dragon&#039;s Blood",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 2000,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-aceite-esencial-dragons-blood-c35f214392ce84e05b17005786748050-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Dragon&#039;s Blood. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Dragon&#039;s Blood.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191606237",
    "name": "Air Cool Manzana Verde",
    "category": "otros",
    "categoryLabel": "Saphirus Air Cool",
    "price": 1800,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/r8e16q07fp2h49urlsssi0zkb5to6lzk7yhxh8ph-2-9264f280cd702efbcf17005787942584-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Air Cool Manzana Verde. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Air Cool Manzana Verde.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191681329",
    "name": "Hornillo Eléctrico",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/hornillo-09f016d47b0af03b9917005986976047-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Hornillo Eléctrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Hornillo Eléctrico.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191763041",
    "name": "Perfume Mini 508 - J´adore",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/mini-milano-508-jdr-1-89d81577f86e1c1c5117006637220207-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 508 - J´adore. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191770656",
    "name": "Equipo Digital LCD",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aromatizadordigital-0aaa1f124f1a30c19717006658927048-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Digital LCD. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191775740",
    "name": "Sahumerios Ambar Aaruda",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-aaruda-3-cc2e62c4e272b2d78417006677595498-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Aaruda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Aaruda.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191775840",
    "name": "Sahumerios Ambar Amber",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-amber-3-e49c27fa08bef7526617006678183504-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Amber. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Amber.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191776400",
    "name": "Sahumerios Ambar Benzoin",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-benzoin-3-eff7d88f89fbe7943c17006680165394-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Benzoin. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Benzoin.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191780134",
    "name": "Sahumerios Ambar Citronela",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-citronela-3-d6ebc2f28402db4a5b17006690273084-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Citronela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Citronela.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191780327",
    "name": "Sahumerios Ambar Sandal Ambar",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-sandal-amber-3-c1b178ab5a77dd073917006691187288-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Sandal Ambar. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Sandal Ambar.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191780472",
    "name": "Sahumerios Ambar White Sage",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-white-saga-3-b4952993971d99f55817006691814060-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar White Sage. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar White Sage.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191780787",
    "name": "Sahumerios Ambar Dragon´s Blood",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-dragon-blood-3-4b3d9bc322c27f5bc517006692765098-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Dragon´s Blood. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Dragon´s Blood.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191781005",
    "name": "Sahumerios Ambar Violeta",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-violeta-3-b486178d8b2d7241dc17006693749967-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Violeta. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Violeta.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191781876",
    "name": "Sahumerios Ambar Vainilla",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-vainilla-3-29374e275d090dae1e17006694377715-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Vainilla.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191782068",
    "name": "Sahumerios Ambar Sándalo Rosa",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-sandalo-rosa-3-d76d70a7a207602ee117006698882888-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Sándalo Rosa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Sándalo Rosa.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191782301",
    "name": "Sahumerios Ambar Sándalo Canela",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-sandalo-canela-3-49997292e4c0049cb317006699558157-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Sándalo Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Sándalo Canela.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191782684",
    "name": "Sahumerios Ambar Sándalo",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-sandalo-3-03fb55d8f5535b6da617006700941461-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Sándalo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Sándalo.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191782825",
    "name": "Sahumerios Ambar Rosa",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-rosa-3-7cd98ec8fa5518b2fb17006701495131-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Rosa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Rosa.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191782960",
    "name": "Sahumerios Ambar Patchouli",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-patchouli-3-672b73e88719deba0e17006701999673-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Patchouli. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Patchouli.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191783081",
    "name": "Sahumerios Ambar Palo Santo",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-palo-santo-3-757614e6c367699f1917006702538514-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Palo Santo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Palo Santo.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191783258",
    "name": "Sahumerios Ambar Night Queen",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-night-queen-3-20e1962e42821b82c217006703245463-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Night Queen. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Night Queen.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191783729",
    "name": "Sahumerios Ambar Nagchampa",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-nagchampa-3-3137926a828121455a17006705333089-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Nagchampa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Nagchampa.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-191783941",
    "name": "Sahumerios Ambar Musk",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-musk-3-dce50acde36fd9c4f317006706136475-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Musk. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Musk.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192488275",
    "name": "Sahumerios Ambar Coco",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-coco-3-35d5615d6ed87668b117011970447301-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Coco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Coco.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192490015",
    "name": "Sahumerios Ambar Copal",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-copal-3-4df39b51da3ba50fa317011976035748-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Copal. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Copal.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192490185",
    "name": "Sahumerios Ambar Frutilla",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-frutilla-3-f80dd88ecbd05010f317011976477220-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Frutilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Frutilla.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192494334",
    "name": "Sahumerios Ambar Incienso",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-incienso-3-78b1c30d026b998cf517011987364948-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Incienso. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Incienso.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192494532",
    "name": "Sahumerios Ambar Incienso",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-incienso-mirra-3-2c5d8a98c0fb31686617011988245605-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Incienso. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Incienso.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192497801",
    "name": "Sahumerios Ambar Jazmín",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-jazmin-3-f0c909a89e1c7cf50b17011988690211-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Jazmín. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Jazmín.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192497965",
    "name": "Sahumerios Ambar Lavanda",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-lavanda-3-6f5a950b16a485add517011998719573-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Lavanda.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192498209",
    "name": "Sahumerios Ambar Limón",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-limon-3-98de4a6fc75aacbf8217011999459966-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Limón.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192498358",
    "name": "Sahumerios Ambar Mirra",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-mirra-3-6be2e43fa91fc5ec4817011999891153-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Mirra. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Mirra.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192500755",
    "name": "Hornillo cerámico pequeño",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/hornillo-ceramico-saphirus-beige-pequeno-fi-feed-ccd5b98afe657951c917012631899517-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Hornillo cerámico pequeño. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Hornillo cerámico pequeño.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192501198",
    "name": "Hornillo cerámico grande",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/hornillo-ceramico-saphirus-marfil-grande-fi-feed-c13b8ebeae63fb092917012631664462-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Hornillo cerámico grande. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Hornillo cerámico grande.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-192501703",
    "name": "Velas de Noche x 12 un",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/velas_blanco-53266f44a0b44592bd17012007731992-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Velas de Noche x 12 un. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-195580075",
    "name": "Difusor Premium Durazno &amp; Azahares",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/dp-durazno-y-azahares-sf-a1a6d8cd0c3d6fc80017035971033637-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Premium Durazno &amp; Azahares. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-195581466",
    "name": "Difusor Premium Cardamomo &amp; Anis",
    "category": "difusores",
    "categoryLabel": "Difusor Premium",
    "price": 5500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/dp-cardamomo-y-anis-sf-665e6c37ca77fdb57217035978583049-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Premium Cardamomo &amp; Anis. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-195582639",
    "name": "Combo Fragancias Mini Milano Masculino",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/combo-fragancias-mini-milano-masculino-fi-feed-b8897d7fa53290ab5617035985779938-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Combo Fragancias Mini Milano Masculino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-195582738",
    "name": "Combo Fragancias Mini Milano Femenino",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 9500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/combo-fragancias-mini-milano-femenino-fi-feed-1-1bb4737ff4e81c24ae17035986580274-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Combo Fragancias Mini Milano Femenino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-196830818",
    "name": "Textil Hypnotic Scent",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-hypnotic-scent-e80cc6f129b474dfde17048046557753-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Hypnotic Scent. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-196830929",
    "name": "Textil Yourself",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 3200,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-yourself-e91bb5f949e292489317048047405790-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Yourself. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-198414768",
    "name": "Difusor Coco Maracuyá",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 4500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-aromatico-coco-maracuya-32e1460405775087cb17072485039919-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor Coco Maracuyá. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-198414967",
    "name": "Difusor Mango",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 4500,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-aromatico-mango-e52db09d1df0b0bf5a17072485382503-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Difusor Mango. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-201508263",
    "name": "Aceite para Hornillos Frutilla",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite-para-hornillos-saphirus-frutilla-5d0017400d17b7b61717083466276492-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Frutilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Frutilla.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-201508341",
    "name": "Aceite para Hornillos Rosas",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aceite-para-hornillos-saphirus-rosas-d2688a46b48a5bc87617083467042133-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Rosas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Rosas.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-201518082",
    "name": "Pack Primaveral",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textiles-pack-primaveral-1-18676d3fe3a5095ce117083506506081-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Pack Primaveral. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-201701800",
    "name": "Textil Pure XS",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/saphirus-textil-xs-1-34c2f9d9961c0b9caf17084534695153-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Pure XS. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-205131379",
    "name": "Difusor Bad Man",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-saphirus-bad-man-fondo-blanco-c841d8bf74e7bc666117107676330639-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Bad Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-205131571",
    "name": "Difusor Clean Cotton",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/difusor-saphirus-clean-cotton-fondo-blanco-a09832d3a42f16415517107676852654-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Clean Cotton. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-206274200",
    "name": "Perfume Mini 518 – SCAN",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/518-scan-milano-sf-d422e3e7f0c46701a517114680639584-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 518 – SCAN. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-206274312",
    "name": "Perfume Mini 519 – MWAY",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/519-mway-milano-sf-08563653412efff3e217114681138696-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 519 – MWAY. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-206274411",
    "name": "Perfume Mini 213 – PHANT",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/213-phant-milano-sf-dd3068835633fd6b2a17114681595501-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 213 – PHANT. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-208156451",
    "name": "Perfume Mini 212 – SAUV",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/212-sauv-milano-sf-1-2140dd6714407bc77b17127627882078-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Mini 212 – SAUV. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Pimienta de Sichuan, bergamota de Calabria y pimienta.",
      "corazon": "Lavanda, geranio, pimienta rosa y elemí.",
      "fondo": "Ambroxan, cedro y ládano."
    }
  },
  {
    "id": "sheru-208791116",
    "name": "Equipo Analógico Grey con toque lateral – Linea Deco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240415-equipo-deco-grey-nblct-saphirus-053681da3202985ffa17131949752186-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Analógico Grey con toque lateral – Linea Deco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-208791318",
    "name": "Equipo Analógico Rose con toque lateral – Linea Deco",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240415-equipo-deco-soft-rose-saphirus-5db07c2d8149e5b24617131950523826-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Equipo Analógico Rose con toque lateral – Linea Deco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-214582927",
    "name": "Aceite para Hornillos Cedro",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240523-ambar-aceite-hornillo-cedro-6ac93e53d780e86e4417169025115531-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Cedro. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Cedro.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-214583133",
    "name": "Aceite para Hornillos Ruda y Romero",
    "category": "aceites",
    "categoryLabel": "Aceites Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240523-ambar-aceite-hornillo-ruda-y-romero-870d21b2f3ce79a81b17169025719607-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aceite para Hornillos Ruda y Romero. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Aceite para Hornillos Ruda y Romero.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-218139496",
    "name": "Difusor Lima Limón",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240618-difusor-lima-limon-saphirus-c9e7a85935d25ccc3517192394366634-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Lima Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-218139672",
    "name": "Difusor Melocotón Blanco",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240618-difusor-melocoton-blanco-saphirus-b886fe332d8091da0517192394882448-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Melocotón Blanco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259550918",
    "name": "Difusor Pétalos de Orquídeas",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240708-difusor-aromatico-petalos-de-orquideas-saphirus-df01cadabce588007a17418058282149-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Difusor Pétalos de Orquídeas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259551411",
    "name": "Difusor Lavanda Vainilla",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240708-difusor-aromatico-lavanda-vainilla-saphirus-1-541622a226e09a816317418060080576-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Difusor Lavanda Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259552120",
    "name": "Difusor Bergamota &amp; Cedro",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240930-difusor-bergamota-cedro-2cf5c6c73ea189f3b717418061505677-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Difusor Bergamota &amp; Cedro. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259552373",
    "name": "Difusor Cookies &amp; Cream",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250204-difusor-cookies-cream-sf-saphirus-dddd44ab4bb303877a17418061977169-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Difusor Cookies &amp; Cream. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259552576",
    "name": "Difusor Sandía Pepino",
    "category": "difusores",
    "categoryLabel": "Difusor de Aromas",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250204-difusor-sandia-pepino-sf-saphirus-1-91d263cbdb7d645a7917418062435578-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Difusor Sandía Pepino. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259553096",
    "name": "Aerosol Wanted",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241030-aerosol-wanted-saphirus-9ec6367a11e7a7a28017418063423990-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Wanted. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259553365",
    "name": "Aerosol Peonias y Cedro",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241030-aerosol-peonias-y-cedro-saphirus-812ce9ff5b7099bd1817418063860323-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Aerosol Peonias y Cedro. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259553808",
    "name": "Aerosol Mango",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250107-aerosol-mango-saphirus-1a6bd4cca781f0484717418064508870-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Aerosol Mango. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259554188",
    "name": "Aerosol Clean Cotton",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250107-aerosol-clean-cotton-saphirus-1-5d94b260dd61578d3d17418065446097-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Aerosol Clean Cotton. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259557421",
    "name": "Textil Scandal Man",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/textil-scandal-man-saphirus-439b38446b881fab2617418072154041-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Scandal Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259557675",
    "name": "Textil Black",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/textil-black-xs-saphirus-474be1f040ad8be15e17418072617271-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Black. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259558024",
    "name": "Textil Scandal Fem",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240812-textil-scandal-fem-saphirus-1-377e863d17045b08a417418073373315-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Scandal Fem. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259558407",
    "name": "Textil Peonias y Cedro",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240911-textil-peonias-y-cedro-saphirus-1-079b0bd334ee98266e17418074332014-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Textil Peonias y Cedro. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259558684",
    "name": "Textil Fama",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240812-textil-fama-saphirus-611feb4b030cac2e3417418075030746-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Fama. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259558912",
    "name": "Textil Fresias y Bergamota",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240911-textil-fresias-y-bergamota-saphirus-2fc594109edfb9ec4517418075602503-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Fresias y Bergamota. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259559101",
    "name": "Textil Bergamota &amp; Cedro",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240930-aromatizador-textil-bergamota-cedro-bc9a6b67dcbbc2158217418076009631-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Textil Bergamota &amp; Cedro. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259559370",
    "name": "Textil Salvaje",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241210-textil-salvaje-saphirus-62bd0ce6ab92d72aee17418076792492-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Salvaje. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259559563",
    "name": "Textil Good Woman",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241210-textil-good-woman-saphirus-2d8deac4ae0e937f6517418077202225-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Good Woman. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259559732",
    "name": "Textil Invicto Legend",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250218-textil-invicto-legend-sf-sapfirus-2b8dee92782b6c72b617418077626921-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Invicto Legend. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259559921",
    "name": "Textil Breeze",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250218-textil-breeze-sf-saphirus-b681bfe65b692d555e17418078227157-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Breeze. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259561531",
    "name": "Dispositivo Soft Rose + Repuesto Touch Pétalos Florales",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240719-blister-compuesto-soft-rose-y-petalos-florales-saphirus-e28e9b592ffa8dae8f17418082299485-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Dispositivo Soft Rose + Repuesto Touch Pétalos Florales. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259561805",
    "name": "Dispositivo White + Respuesto Touch Frutos Rojos",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240719-blister-compuesto-white-y-frutos-rojos-saphirus-99d6ff2d90db76f01e17418082866798-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Dispositivo White + Respuesto Touch Frutos Rojos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259562047",
    "name": "Dispositivo Light Blue + Repuesto Touch Agua Marina",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240719-blister-compuesto-light-blue-y-agua-marina-saphirus-cfe06b38eed29bbc1c17418083707779-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Dispositivo Light Blue + Repuesto Touch Agua Marina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259562260",
    "name": "Dispositivo Golden Sand + Repuesto Touch Mix Citrico",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240719-blister-compuesto-golden-sand-y-mix-citricos-saphirus-89eff768837a6b97b217418084258119-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Dispositivo Golden Sand + Repuesto Touch Mix Citrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259562436",
    "name": "Repuesto Touch Mix Citrico",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240719-blister-individual-mix-citricos-saphirus-026ca9641c7156413d17418084749969-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Repuesto Touch Mix Citrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259562583",
    "name": "Repuesto Touch Frutos Rojos",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240719-blister-individual-frutos-rojos-saphirus-c0596b53ab233a3be417418085108733-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Repuesto Touch Frutos Rojos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259562758",
    "name": "Repuesto Touch Agua Marina",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240719-blister-individual-agua-marina-saphirus-006692c66bdb0b72a317418085507455-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Repuesto Touch Agua Marina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259562969",
    "name": "Repuesto Touch Pétalos Florales",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240719-blister-individual-petalos-florales-saphirus-6026e873733f0f8f3d17418085978682-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Repuesto Touch Pétalos Florales. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259563819",
    "name": "Holder Grey + Sensaciones Lavanda",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241226-sensaciones-lavanda-saphirus-c1d6323df04879db7917418087497274-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Holder Grey + Sensaciones Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259564119",
    "name": "Holder White + Sensaciones Bosque De Pinos",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241226-sensaciones-bosque-de-pinos-saphirus-c58ee0ecca88174b3917418088226618-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Holder White + Sensaciones Bosque De Pinos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259564352",
    "name": "Holder Clear + Sensaciones Brisa Marina",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241226-sensaciones-brisa-marina-saphirus-7e019ab3ace26d337217418088873985-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Holder Clear + Sensaciones Brisa Marina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259564669",
    "name": "Holder Golden Sand + Sensaciones Citrico",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241226-sensaciones-citrico-saphirus-c5b4e0d2592f7b023617418089865510-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Holder Golden Sand + Sensaciones Citrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259565000",
    "name": "Bolsas Ecológicas Ondas",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240826-bolsa-ecologica-curvas-saphirus-post-eff1fd31394f86346a17418090544365-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Bolsas Ecológicas Ondas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259565216",
    "name": "Limpiador Liquido Mix Cítrico",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240920-shiny-limpiador-liquido-mix-citrico-be8a378eb6d9df5dd717418091067413-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Limpiador Liquido Mix Cítrico. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259565516",
    "name": "Limpiador Liquido Lavanda",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240920-shiny-limpiador-liquido-lavanda-fcfe5f6ebeff8c690917418091708394-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Limpiador Liquido Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259565785",
    "name": "Limpiador Liquido Marina",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240920-shiny-limpiador-liquido-marina-0ef413856ba10026ce17418092864332-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Limpiador Liquido Marina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259565981",
    "name": "Limpiador Liquido Frutos Rojos",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240920-shiny-limpiador-liquido-frutos-rojos-8c48ca86d2e238f8cc17418093350946-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Limpiador Liquido Frutos Rojos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259566892",
    "name": "Limpiador Líquido Tropical",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250127-limpiador-tropical-shiny-saphirus-36645d71ecc8ee20c517418096018024-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Limpiador Líquido Tropical. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259567111",
    "name": "Limpiador Líquido Pétalos Florales",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250127-limpiador-petalos-florales-shiny-saphirus-a41a08273ae1fbea0c17418096583169-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Limpiador Líquido Pétalos Florales. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259567455",
    "name": "Repelente Spray Extra Duración 60ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241210-repelente-pet60ml-deet-25-post-saphirus-red-on-1-4b203a5ca53dd1bd9e17418097497058-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Repelente Spray Extra Duración 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259567622",
    "name": "Repelente Spray 60ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241210-repelente-pet60ml-deet-15-post-saphirus-red-on-c9da5e13348b74651917418097874364-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Repelente Spray 60ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259567726",
    "name": "Repelente Spray Extra Duración 200ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241210-repelente-spray-200ml-deet-25-post-saphirus-red-on-5fdfdbef8a2668426f17418098149573-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Repelente Spray Extra Duración 200ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259567844",
    "name": "Repelente Spray 200ml",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241210-repelente-spray-200ml-deet-15-post-saphirus-red-on-b6c932095aabfe0a6f17418098455590-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Repelente Spray 200ml. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259568010",
    "name": "Repelente Aerosol Extra Duración",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241210-repelente-aerosol-131g-deet25-post-saphirus-red-on-1-573c8d3be657cc1fe017418098902426-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Repelente Aerosol Extra Duración. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259568115",
    "name": "Repelente Aerosol",
    "category": "aerosoles",
    "categoryLabel": "Aerosol Ambiental",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20241210-repelente-aerosol-131g-deet15-post-saphirus-red-on-1-4248c355d05dc4b78617418099112870-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Repelente Aerosol. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-259568758",
    "name": "Lustramuebles",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20240920-shiny-lustramueble-original-ca1cb4d5c82657b2ee17418100348422-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Lustramuebles. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285586394",
    "name": "Himalaya Bamboo",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-bamboo-himalaya-1-74cc446cffe9f0740d17543343894805-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Himalaya Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285587076",
    "name": "Himalaya Coco Vai",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-coco-vai-himalaya-1-d1c0fedac4d526b54c17543346033016-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Himalaya Coco Vai. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285701359",
    "name": "Himalaya Cony",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-cony-himalaya-1-b426f29e64c9ae531717543980188486-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Himalaya Cony. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285701891",
    "name": "Himalaya Flores Blancas",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-flores-blancas-himalaya-1-1bd95ec347aa45c49e17543981974185-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Himalaya Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285702322",
    "name": "Himalaya Frutos Patagónicos",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-frutos-patagonicos-himalaya-1-c51eeb1c824d93bec017543983169489-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Himalaya Frutos Patagónicos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285702829",
    "name": "Himalaya Lavanda",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-lavanda-himalaya-1-0f5179c2a31fc008eb17543984404252-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Himalaya Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285702959",
    "name": "Himalaya Limón",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-limon-himalaya-1-63695c810f35b2160317543984922053-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Himalaya Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285703021",
    "name": "Himalaya Linah",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-linah-himalaya-1-09ca787319570995a517543985326485-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Himalaya Linah. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285703083",
    "name": "Himalaya Rocío",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-rocio-himalaya-1-d4c43c23628569002617543985723398-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Himalaya Rocío. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285703141",
    "name": "Himalaya Uva",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-uva-1-43c905b0b883e5152817543986111826-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Himalaya Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285703675",
    "name": "Hierbas Clavo de Olor",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-clavo-de-olor-hierbas-1-1-682e6c4e4c734cd38717543988911889-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Hierbas Clavo de Olor. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285703886",
    "name": "Hierbas Gardenia y Caléndula",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-gardenia-y-calendula-hierbas-1-1-f2f913704cf2e189e417543989838260-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Hierbas Gardenia y Caléndula. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285704123",
    "name": "Hierbas Jazmín y rosas",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-jazmin-y-rosas-hierbas-1-1-55e78ab1734d4bd5f517543990839553-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Hierbas Jazmín y rosas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285704239",
    "name": "Hierbas Lavanda y rosas",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-lavanda-y-rosas-hierbas-1-dd30c359cd6a8dd15d17543991406317-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Hierbas Lavanda y rosas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285704318",
    "name": "Hierbas Magnolias",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-magnolias-hierbas-1-7aea61cbe8307c2a7517543991780231-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Hierbas Magnolias. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285704413",
    "name": "Hierbas Palo Santo y Sándalo",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-palo-santo-y-sandalo-hierbas-1-1-f2df6317ddf05ce7e917543992355534-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Hierbas Palo Santo y Sándalo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285704585",
    "name": "Hierbas Rosas",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-rosas-hierbas-1-1-c251520bcc4e5de97417543993385465-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Hierbas Rosas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285704797",
    "name": "Hierbas Té verde y Champa",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250717-sahumerio-te-verde-y-champa-hierbas-1-dad12407ee2e6502d517543993977099-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Hierbas Té verde y Champa. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285706426",
    "name": "Perfume Nova",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-nova-femme-sf-saphirusparfum-54334a33c899684cdf17543997063552-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Nova. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285706620",
    "name": "Perfume Olympic",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-olympic-femme-sf-saphirusparfum-013aba1062f020c3fd17543997890788-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Olympic. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285706733",
    "name": "Perfume CK One",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250704-ck-one-unisex-saphirus-parfum-190bbb44352af080a217543998426692-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume CK One. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285706837",
    "name": "Perfume Scandal Fem",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-scandalem-femme-sf-saphirusparfum-c52a8f7e8b6dab63b617543998964139-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Scandal Fem. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285707108",
    "name": "Perfume Y",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-y-homme-sf-saphirusparfum-90795f648b25fb027a17544000190086-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Y. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285707207",
    "name": "Perfume Pure XS Fem",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-pure-xs-fem-femme-sf-saphirusparfum-2f270da819685ebe4717544000719290-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Pure XS Fem. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285707299",
    "name": "Perfume Invicto Legend",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-invicto-legend-homme-sf-saphirusparfum-2464f820fc4d8e512817544001275150-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Invicto Legend. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285707415",
    "name": "Perfume Polo",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-polo-homme-sf-saphirusparfum-1c0e55d29fe35c00e217544001707303-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Polo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285707540",
    "name": "Perfume Lady",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-lady-femme-sf-saphirusparfum-152d3228be782cb65c17544002235788-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Lady. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285707636",
    "name": "Perfume Good Woman",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-good-woman-femme-sf-saphirusparfum-9bf7e98184ff74c3c517544002757378-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Good Woman. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285707779",
    "name": "Perfume Amor",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-amor-femme-sf-saphirusparfum-3cf977c960b60f259617544003225236-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Amor. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285708021",
    "name": "Perfume Salvaje",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-salvaje-homme-sf-saphirusparfum-c941e15380baddb0ec17544004202321-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Salvaje. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285708074",
    "name": "Perfume Faren",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-faren-homme-sf-saphirusparfum-ac08f9576255cc282e17544004642493-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Faren. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285708141",
    "name": "Perfume Male",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-male-homme-sf-saphirusparfum-57edf626df0bf896ff17544005046682-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Male. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285708262",
    "name": "Perfume C Water",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-c-water-homme-sf-saphirusparfum-32241eb0f4e045bd0217544005580026-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume C Water. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285708314",
    "name": "Perfume Flowers",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-flowers-femme-sf-saphirusparfum-dc88e3d22f9d709e7a17544005951412-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Flowers. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285708395",
    "name": "Perfume Blue",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-blue-femme-sf-saphirusparfum-f8ec8b28e152239c7e17544006287246-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Blue. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285708578",
    "name": "Perfume Opium",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-opium-femme-sf-saphirusparfum-1a3cf2938af763ba4717544007095561-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Opium. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285709283",
    "name": "Perfume CH Man",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-ch-man-homme-sf-saphirusparfum-0f93db240984bc127317544007492146-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume CH Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285709401",
    "name": "Perfume Pure XS Man",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-pure-xs-man-homme-sf-saphirusparfum-112ecd229795af555917544010114375-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Pure XS Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285709471",
    "name": "Perfume Invicto",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-invicto-homme-sf-saphirusparfum-df2279af62fb084c2f17544010526799-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Invicto. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285709687",
    "name": "Perfume Scandal Man",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-scandal-man-homme-sf-saphirusparfum-3d719b65c592bf03f217544011235551-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Scandal Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285709756",
    "name": "Perfume Vida Bella",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-vida-bella-femme-sf-saphirusparfum-0a99bb64d6e7f2339317544011570439-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Vida Bella. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-285709836",
    "name": "Perfume Divina",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-divina-femme-sf-saphirusparfum-0617f1318077ea84c017544011930927-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Divina. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285709957",
    "name": "Perfume Phant",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-phant-homme-sf-saphirusparfum-4711b1b2b8f9b3338f17544012310319-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Phant. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710056",
    "name": "Perfume N°5",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-n5-femme-sf-saphirusparfum-75f66f74644b19ba9117544012687045-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume N°5. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710178",
    "name": "Perfume 212 Heroes Fem",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-heroes-fem-femme-sf-saphirusparfum-760352ef07c4fcb33e17544013142994-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 212 Heroes Fem. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710295",
    "name": "Perfume Jador",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-jador-femme-sf-saphirusparfum-d0a478a8804c473fb317544013604324-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Jador. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710406",
    "name": "Perfume Bad Man",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-bad-man-homme-sf-saphirusparfum-5055855af434fa1ac817544014038042-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Bad Man. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710515",
    "name": "Perfume Very Good Woman",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-very-good-woman-femme-sf-saphirusparfum-1f0894353ebe897d7617544014409384-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Very Good Woman. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710670",
    "name": "Perfume Bad Man Cobalt",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-bad-man-cobalt-homme-sf-saphirusparfum-ebb04465ae6b561ca017544014826410-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Bad Man Cobalt. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710788",
    "name": "Perfume 212 NYC",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-212-nyc-femme-sf-saphirusparfum-1cb3ba296e3189303417544015204560-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 212 NYC. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710892",
    "name": "Perfume Idol",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-idol-femme-sf-saphirusparfum-6c7a325896397db18d17544015634854-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Idol. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285710994",
    "name": "Perfume Wanted",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-wanted-homme-sf-saphirusparfum-3389507986728b657c17544016015149-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Wanted. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285711104",
    "name": "Perfume Fama",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-fama-femme-sf-saphirusparfum-9346073d27f8e2ac0617544016408175-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Fama. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285711257",
    "name": "Perfume One Million",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-one-million-homme-sf-saphirusparfum-0ce780cb3fadf7ad2417544016761358-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume One Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-285711364",
    "name": "Perfume Si",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-si-femme-sf-saphirusparfum-cf9c97097dc982bcd317544017279418-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume Si. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285711488",
    "name": "Perfume M Way",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250626-perfumes-m-way-femme-sf-saphirusparfum-1d6c4a3f2c45bb148417544017653769-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume M Way. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285712386",
    "name": "Limpiador Líquido Bebé",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250507-limpiador-liquido-bebe-shiny-05e84d3138d5f3345a17544020783990-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Limpiador Líquido Bebé. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-285712556",
    "name": "Limpiador Líquido Bamboo",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250507-limpiador-liquido-bamboo-shiny-202e78adf4820fd7c417544021290165-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Limpiador Líquido Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-287535739",
    "name": "Textil Pistacho Caramel",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250804-textil-pistacho-caramel-sf-saphirus-min-d10534cc6850f40a2917551778235272-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Textil Pistacho Caramel. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-287535997",
    "name": "Textil Erba",
    "category": "textiles",
    "categoryLabel": "Aromatizante Textil",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/20250804-textil-erba-sf-saphirus-min-a240e3846e5b7c84e917551778795341-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Textil Erba. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182178446",
    "name": "Antihumedad 145g",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/anthumedad-foto-producto-145-1-34238113156ee6cd2b17086290476205-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Antihumedad 145g. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182297512",
    "name": "Lapicera Capri",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bia01247-scaled-1-430x4301-228303f01ada3a9c8c16939228638332-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Lapicera Capri. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182297701",
    "name": "Vaso Termico Blanco Mugg 02",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bia01348-scaled-11-f9abdb6fdf3dcd5a0416939229997773-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Vaso Termico Blanco Mugg 02. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182297848",
    "name": "Vaso Termico Azul Mugg 01",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/bia01356-scaled-11-088cfae3b02f49f06d16939230798751-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Vaso Termico Azul Mugg 01. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-182351818",
    "name": "Sahumerios Fancy Bouquet",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-fancybouquet-430x4301-38af3be7f0c050ec0416939463740819-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Fancy Bouquet. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Fancy Bouquet.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352293",
    "name": "Sahumerios Palo Santo",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-palosanto-430x4301-858e917904c037769016939465813197-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Palo Santo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Palo Santo.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-182352760",
    "name": "Sahumerios Vainilla",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sahumerios-vainilla-430x4301-f1fb08f97c123db81116939467689403-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Sahumerios Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Vainilla.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  },
  {
    "id": "sheru-187504844",
    "name": "Sensaciones Bosque de Pinos",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sensaciones-bosquedepinos-1-1e8976f34741e35b8516977244944124-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sensaciones Bosque de Pinos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia amaderado.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187505842",
    "name": "Sensaciones Vainilla",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sensaciones-vainilla-5035a2de101f9b64b316977264240242-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Sensaciones Vainilla. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-187506010",
    "name": "Sensaciones Orange",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/sensaciones-orange-55f6139dc0ce02454f169772650618881-278608bd8ac53f9a8616977265361081-50-0.jpg",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Sensaciones Orange. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191676242",
    "name": "Air Cool Chicle",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/1o3izmmyw3tq0ne1gjaqnkpk7txq3vjcfahjcro3-1-ef8085e8fb1703089417005973920562-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Air Cool Chicle. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191676740",
    "name": "Air Cool Acqua",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/1ova3o26hl4h9ifmgkzjhlna5s9eymqljccmzs4u-1-1c64b9826fe66ca02217005975107952-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Air Cool Acqua. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191677432",
    "name": "Air Cool Uva",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/6esiexcmiqglgvdt3m2vqidbhyri2ckhqpkook1n-1-542591b94ed44c766617005976634701-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Air Cool Uva. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191679210",
    "name": "Air Cool Limón",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/8r1alkpdb5xefb9ubnesfzimmwhol1581slgucyx-1-ff33f34bdb48c783b617005981036482-640-0.webp",
    "featured": false,
    "family": "citrico",
    "familyLabel": "Cítrico",
    "description": "Experimenta el encantador aroma Air Cool Limón. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia cítrico.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191679561",
    "name": "Air Cool Frutos Rojos",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/aircool_frutosrojos-dfaa2d8eac7b90b39217005981152407-640-0.webp",
    "featured": false,
    "family": "frutal",
    "familyLabel": "Frutal",
    "description": "Experimenta el encantador aroma Air Cool Frutos Rojos. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia frutal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191679658",
    "name": "Air Cool Coco",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/cmwyhibdoktzzkuauycar3fcdnlekspn2so73f19-1-7c0c9e25c608e82a8117005981547557-640-0.webp",
    "featured": false,
    "family": "dulce",
    "familyLabel": "Dulce/Gourmet",
    "description": "Experimenta el encantador aroma Air Cool Coco. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia dulce/gourmet.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191679899",
    "name": "Air Cool Bamboo",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/givz38evyedum6u4sefppej64mfuxbucqmncmzoe-1-1c7ce213a6a2c735d517005982308040-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Air Cool Bamboo. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191680258",
    "name": "Air Cool Flores Blancas",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/gxxvziiltqdcfd8sstjowarhgiulorvfhrsejcgv-1-8cd2ec26cda84c2f9417005983922057-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Air Cool Flores Blancas. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191680376",
    "name": "Air Cool Lavanda",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/qmzll57ubaff0wfroyvwt1f8dsllk6ngdytfckv0-1-99aa8b9a03e7da861217005984421469-640-0.webp",
    "featured": false,
    "family": "floral",
    "familyLabel": "Floral",
    "description": "Experimenta el encantador aroma Air Cool Lavanda. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia floral.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191753806",
    "name": "Perfume 204 - Invictus",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-204-inv-62da3554e47eeb74d317006611731209-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 204 - Invictus. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191754024",
    "name": "Perfume 517 - Idole",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/517-idol-1200x1200-tienda-26bdc509c24fe90e3517006612449998-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 517 - Idole. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191754170",
    "name": "Perfume 210 - Bad Boy",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/210-bd-boy-1200x1200-tienda-f8f5d770aab177b9dd17006613341929-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 210 - Bad Boy. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191754357",
    "name": "Perfume 209 - Pure XS Men",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-209-pxshomme-b29ae1ccbe68cbe4b317006614100559-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 209 - Pure XS Men. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191757191",
    "name": "Perfume 515 - Pure XS Fem",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-515-pxs-bc5fff7c7a10e3d1af17006617654556-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 515 - Pure XS Fem. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191757530",
    "name": "Perfume 513 - SI",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-513-si-3e8108a75fd7708cf817006622528787-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 513 - SI. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191758305",
    "name": "Perfume 206 - Polo Green",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-206-plo-7654f4f0ef7108fc7f17006624192485-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 206 - Polo Green. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191758596",
    "name": "Perfume 207 - Wanted",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-207-wtd-acbff8e1cbdb88213417006624864920-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 207 - Wanted. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191760268",
    "name": "Perfume 509 - Flower",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-509-flw-4f6ac293d8ce83965917006625551568-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 509 - Flower. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191760469",
    "name": "Perfume 508 - J´adore",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-508-jdr-7f9640f348cbcca85717006629125592-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 508 - J´adore. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191761426",
    "name": "Perfume 507 - La Vie est Belle",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-507-vdb-b59137310bdf02af7617006632148832-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 507 - La Vie est Belle. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Grosellas negras y pera.",
      "corazon": "Iris, jazmín y flor de azahar del naranjo.",
      "fondo": "Pranilé, vainilla, pachulí y haba tonka."
    }
  },
  {
    "id": "sheru-191762464",
    "name": "Perfume 504 - Olympea",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-504-olp-350d4372f2e93717dc17006634110676-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 504 - Olympea. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Jazmín de agua, mandarina verde y flor de jengibre.",
      "corazon": "Vainilla salada y acordes marinos.",
      "fondo": "Ámbar gris, madera de cachemira y sándalo."
    }
  },
  {
    "id": "sheru-191762708",
    "name": "Perfume 205 - One Million",
    "category": "perfumes",
    "categoryLabel": "Perfumes Milano",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/perfume-205-oml-152e0c7052af281e8e17006636239225-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Perfume 205 - One Million. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Mandarina sanguínea, toronja (pomelo) y menta.",
      "corazon": "Canela, notas especiadas y rosa.",
      "fondo": "Cuero, notas amaderadas, ámbar y pachulí hindú."
    }
  },
  {
    "id": "sheru-191763244",
    "name": "Agua Micelar",
    "category": "otros",
    "categoryLabel": "Otros",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/agua-micelar-061d93aaf54fd1c9d617006638652820-640-0.webp",
    "featured": false,
    "family": "fresco",
    "familyLabel": "Fresco/Herbal",
    "description": "Experimenta el encantador aroma Agua Micelar. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Acordes de salida vibrantes y característicos de la familia fresco/herbal.",
      "corazon": "Cuerpo aromático equilibrado y elegante que define la personalidad del perfume.",
      "fondo": "Fondo cálido, persistente y sofisticado de maderas o acordes suaves."
    }
  },
  {
    "id": "sheru-191779686",
    "name": "Sahumerios Ambar Canela",
    "category": "sahumerios",
    "categoryLabel": "Sahumerios Saphirus",
    "price": 0,
    "size": "",
    "image": "https://dcdn-us.mitiendanube.com/stores/003/593/083/products/ambar-sahumerios-canela-3-ba843aea1e257e916a17006682014165-640-0.webp",
    "featured": false,
    "family": "amaderado",
    "familyLabel": "Amaderado",
    "description": "Experimenta el encantador aroma Sahumerios Ambar Canela. Una fragancia de alta concentración seleccionada especialmente de la línea Saphirus / Milano para deleitar tus sentidos.",
    "notes": {
      "salida": "Notas aromáticas de salida que perfuman inmediatamente el ambiente.",
      "corazon": "Esencia concentrada de Sahumerios Ambar Canela.",
      "fondo": "Fondo agradable y de larga duración en tejidos o el aire."
    }
  }
];

const FILTER_DATA = {
  categories: {
    all: 'Todas las Colecciones',
    perfumes: 'Perfumes Milano',
    textiles: 'Aromatizantes Textiles',
    difusores: 'Difusores Premium',
    aerosoles: 'Aerosoles Saphirus',
    sahumerios: 'Sahumerios',
    aceites: 'Aceites Hornillo',
    otros: 'Otros'
  },
  families: {
    all: 'Todas las Familias',
    floral: 'Floral',
    dulce: 'Dulce/Gourmet',
    citrico: 'Cítrico',
    frutal: 'Frutal',
    amaderado: 'Amaderado',
    fresco: 'Fresco/Herbal'
  }
};
