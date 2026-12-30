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
