export type DishCategory = 'breakfast' | 'salad' | 'smoothies' | 'juices';

export type MenuFilter = 'all' | DishCategory;

export interface MenuDish {
  id: string;
  name: string;
  subtitle: string;
  category: DishCategory;
  categoryLabel: string;
  protein: number;
  kcal: number;
  fiber: number;
  price: number;
  description: string;
  image: string;
  ingredients: string[];
  benefits: string[];
  servingNote: string;
}

export interface HeroDish {
  id: string;
  img: string;
  alt: string;
  tag: string;
  title: string;
  switchLabel: string;
  protein: string;
  kcal: string;
}

export interface ShowcaseSlide {
  id: string;
  kicker: string;
  title: string;
  description: string;
  poster: string;
  videoSrc: string;
  alt: string;
}

export interface LoggedEntry {
  uid: number;
  dishId: string | null;
  name: string;
  kcal: number;
  protein: number;
  price: number;
  qty: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrClTV-5QJmsTXJWmYdnKQ-pPRW1BqcJ0PXonBUwwwzTyhtEQT5p2K3PuUenNZ37y_TuPXrMX_2x_d_EqeD3uo7NWK-Wxgxzx5AB6nL9HSnkRj6lmx-eCR9Ykyj97R5tY_zrEPhSih75sb8a2Spxzu6DUnpZddQ6BA0K6zYGvpAhHNwFEwgBMS9Detml54Pt5dZRZLmqfIz92iEjp1zE0aJHbA4ngWJQY7DojtJcHv8DprTLT4exKUpiHg';

export const INTRO_POSTER_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrCbhHlKlxcGOHKc3cN16cgPe7y-F8_Sf6wHw8I6JZ_gMMO7sb7Qh1odH_0atEGvifllV81SuIgOgHdf2QoO5rPWBi7b2b3IYX14LwduC0alhW-FaPsRyB_WrJIWv4b2lb5RCUHda8Vu06xI0RP8pdhlYF4ck9m-YCjxp6_JmFH16pz0hxAnj6aVdrjpvNCLZVOK-IXbBge-n0-I8ovXq132IFEsbdK7ye3ARdKmlRHLHlW402gu6seu2W9PqA';

export const BULK_BANNER_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBJnn3zNML-71xbgC9PiWL22IZKgBBJjM34WwuHwtJuXJ1UYfZshKEgWCOeFb8aZ1ND5AdeKwWLd-JHA4QQAFPkXX8CjO3bKniPIckppF875u1E1eBVT3FG7_X3OYQvinN9MeJAeoZPJ0hwaTw8fhrkkADIc7YAj_p_lf1b1FLjaLAO4QRbP0OpKJUGxj_fzQkdiZwkYeg4LmCLLCr2SPhrofnjM44bOosSM4WqQRgN-7EZd8sgamjo2QE';

export const SEVEN_BITE_BANNER_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrD7qzsI4_SAgFyCfuhUhpqwLRDYuCLwuX_BO0VZzRe4SNZJzxXCY150vuv8iK1-1M3lY-2t-OaDEedbeuZf7trOhE6FDPalpn7DEEHHhR_mKdPtB6PzBY_VGOwj1-yYIOO6F4fxC8eKLJCOoVvE7owNINmapWgMhGu8_pGHuwaZeGHBqNMDMkMBpb2T4zyWzyc98XsD_SRqHSfo2VfB4AR1EOK6zz6gKJr5_Zwj_y4px1F7bRu2YWhA-sE';

export const HERO_DISHES: HeroDish[] = [
  {
    id: 'sprout-salad',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCHH5_im76nVgvb-N_3Vyw2lLsVNdnuNZ4nF6VzhmjdF1KnfPD545k3S_bSeGRiOssQibf1BmIINLTNgUWB7ilqBMSxxawvM1EkgxpQklWt56jv6RE2I6oPBMg2p0h9v5qsFuJqAue2XYYwlepW_dJv5rYwaXTHwWsGzgPoab0-CiEzcsEjm15zVDMOZPJ4Of_nEVOQhsFfQdz0rpA8rezQFcDCZwqsF1xzhggp8ViZmx84t4QK7njSqvY',
    alt: 'Sprout Salad nutrition graphic',
    tag: 'SIGNATURE SALAD',
    title: 'Sprout Salad',
    switchLabel: 'Sprout Salad',
    protein: '12g protein',
    kcal: '220 kcal',
  },
  {
    id: 'peanut-oats',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBCqs-P2MXWA9AqdxTpASD1wuyQheCwiBlcckVNoevInAgXOF2OAxAi7yP17J4KUCF-L_qfYcUDjpn3dKkgWIG1d3UAWR4g9jmaTrc65L_yAGS1D09ibHJybXt7htXPNavJuLcEacTSL3SKg24vwYUoUaz4vjvr3Ru1rar8DW9mSgpC3rPniq5dcJqHSLYd7S04Kbbz8IsUE3wJMP1YhGvZMxv94-EgkpajdxfEFQqHvpealjQBW9uNa6g',
    alt: 'Peanut Butter Oats nutrition graphic',
    tag: 'SIGNATURE BOWL',
    title: 'Peanut Butter Oats',
    switchLabel: 'Peanut Oats',
    protein: '14g protein',
    kcal: '360 kcal',
  },
  {
    id: 'paneer-salad',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCdoyOw04f7vEO2jHBXJRecx7A2CsLsnPew9cR7Z3IYzswjM9YFkHPS9PsBkZ22hOqnvJTnKtV_ULfbyjQO2Tj6G55cGkQ1pwPiLSq-FzB1wNaaI65ZQOy6UJ0d_f6o7RAXtVEF-uqwei8TfjajeR4KLQHGhIS-vXC1VZdgK-7eYVeL55k8TeYqAgoWkjAr7xZ0f-yrSxpI9Samn20rPAiFmopWLM1ClvCTbmE_E1tXx0olGWW-lJdkyjE',
    alt: 'Fresh Paneer Salad nutrition graphic',
    tag: 'PROTEIN SALAD',
    title: 'Fresh Paneer Salad',
    switchLabel: 'Paneer Salad',
    protein: '18g protein',
    kcal: '260 kcal',
  },
  {
    id: 'choco-banana',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDDuAssNqPhdS2OjHiYOn4nyFLeFTL3ALklLUF-LRooMn16UAFBQ_3MUfFH9moXfRiwy-INlEKgda1OVuxdtc7hprc-kga0HsNXMfBVvdaMU9wuTavhwQG_Trp0fujOIi4Lug60GV7JVlNEHGrptLxIl83YaEsn_OU4f-IDHyvi1voUuo1Up93DBnbz-BRFKUY8HgQNKtfqIVcEjtm-BNmvXtV-yXdG2zgShtQvt_hRtJ2pdxJptpwoM8U',
    alt: 'Chocolate Banana Oats nutrition graphic',
    tag: 'ENERGY BOWL',
    title: 'Chocolate Banana Oats',
    switchLabel: 'Choco Banana',
    protein: '14g protein',
    kcal: '340 kcal',
  },
  {
    id: 'nuts-seeds',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCHPuVQhH9IVtqYiIpXneaRt99gotlnWbNYnyD2ytSgpZJFD_-5ZHybc6598ekteiRZ9KdeU0hVChTZ1mwNJVn5CK8p6Zxh_j43riOFegecnLliOWLIB9aZujY112EWoKcX51WpCqYJGHg1dI1GcgvVdrjlWBECcwy71ooJDliCpjPOess_mbRttl-w-vU2N6kaDr1SFQRqcx8T0CK06QwsMbG2cVObDm0uYAcVpWsMmvvfVUOLezJun0c',
    alt: 'Nuts and Seeds Oats nutrition graphic',
    tag: 'OMEGA BOWL',
    title: 'Nuts & Seeds Oats',
    switchLabel: 'Nuts & Seeds',
    protein: '15g protein',
    kcal: '370 kcal',
  },
  {
    id: 'ragi-shake',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDZfyfQsr_dmwvbFYjdPfSRP113q4V6cq9MtJkUD5Y9l8bmR8A9Rj_is-PFMh1kdYMEhQJ0CgSBSVLYYDaJ3l5V2vlBMsZpHRrjt95KE-Ao5tuSJbe_T_DaSHz_3--k32LVYHgl3-3HmzFuEzGijWQkN5nVJR8UBIgT1i8MTgjlsWORaqjNA7OweHWnjpX_y5pzk2E1xZX_KsQ-HApvaiyZAMZKUNpdluDbuFIIHwFm1OowAR3LKC3Orys',
    alt: 'Ragi Shake nutrition graphic',
    tag: 'CALCIUM SHAKE',
    title: 'Ragi Shake',
    switchLabel: 'Ragi Shake',
    protein: '6g protein',
    kcal: '180 kcal',
  },
  {
    id: 'green-smoothie',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAhPsMV4Jt964bKIb0tpT1_-oocls5UGD_z22_qa1jgz_ENdwGj3HNbLhJg1N-7uHhaOxvR6iiWoeGwLzoUhsNVwF2LNMM1XUOwomQRovYczy1cDXLI5fnNs9V7iZD54dEdtypBMnRBjMr5rhKFMc7Q8R3lgFhUIR7RyrDKXY6wyQb9T61povbzaTZb1zp9v4HodmflcqecWy6Z-wnnzUl0oTfILg_lIp4YJqvHACknUqWCE2qpoxMzluQ',
    alt: 'Fresh Green Smoothie nutrition graphic',
    tag: 'DETOX SMOOTHIE',
    title: 'Fresh Green Smoothie',
    switchLabel: 'Green Smoothie',
    protein: '14g protein',
    kcal: '120 kcal',
  },
  {
    id: 'chocolate-shake',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAGJfEvHS8tbnHcrdRpDhfIa6YxgNF6SsTNjB35YfuTPNW7r2wb8qFtRZz70UjbtEaCcTAjcmVBD0uOU9P7mGN23HCbgpsWYKryugCHrHxBG6Z3K2lNyOyp_KxsYzBrSct0qbeqkbfaJdv6w_Dkd5wMXPh8sq2pz8_PAxU5HBamKxKg53csMsAkBrmOxMrygiQ5ttWRjzSjUQMorbJtVEn-5kuQLUtvO72CFQuueW0QISk5Td2Fs38makQ',
    alt: 'Chocolate Shake nutrition graphic',
    tag: 'PROTEIN SHAKE',
    title: 'Chocolate Shake',
    switchLabel: 'Chocolate Shake',
    protein: '12g protein',
    kcal: '200 kcal',
  },
  {
    id: 'abc-juice',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBwSizPE567WxtNKN3XoN9sEWIR7Qy6N_3raxhwX5Ka2dPPOdkEDXRcfACpFpZFakq_YL0jAm7wMKh9pA1rHIsTUoFmmpLXEjyuSnAoEobySQaD5TvItdU_lgKtZ_gnUrHO3lUmgiqDWT9NF8DL9IJwmyPRIfnzzT7QTC0DSg0NUv_kaz3l-hy1CG8fH5VEVwJTIltrKJ7sFQLa-KsEubp6zBDNvMNcgI5A1OGI6Xy8uZDiXawgfywgZ3o',
    alt: 'ABC Juice nutrition graphic',
    tag: 'COLD-PRESSED',
    title: 'ABC Juice',
    switchLabel: 'ABC Juice',
    protein: '2g protein',
    kcal: '110 kcal',
  },
];

export const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'societies',
    kicker: '01 · Societies & Neighborhoods',
    title: 'Better mornings, shared together',
    description:
      'Coordinated early-morning drops bring fresh, coconut-milk bowls straight to your residential community.',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrBBcX65VW7bI3KAHovYFD98sFltRtElTAfcnzch7Gvhdfs9XNC6leBPi8itWTL23OWSnwqftbITITUBfcNW-uzJZaf8R_0obGsk1mGSn7D1Djpey8b0-DRqy8ZHsGVybU_FzgUug_L99aPv00uByPE7sTo0qIcAFs-ptZzaCS0HbLc1-lRiDlODmOpa3yQAcwFonYtyotIOjPq0ZcE0gr1fcnCII8m0wjj-OpP5cfNe0TCmMJsW2PlEf-7DYQ',
    videoSrc: '/assets/aistudio/Societies_8ca832d6.webm',
    alt: 'Fresh berry parfait bowls delivered to residential communities',
  },
  {
    id: 'athletes',
    kicker: '02 · Runners & Athletes',
    title: 'Fuel your next milestone',
    description:
      'Slow-release oats, nut butters, and cold-pressed hydration ready the moment your morning run finishes.',
    poster: INTRO_POSTER_URL,
    videoSrc: '/assets/aistudio/Atheletes_df8a3e85.webm',
    alt: 'Chocolate oats breakfast bowl for runners and athletes',
  },
  {
    id: 'gym',
    kicker: '03 · Gym & Strength',
    title: 'Nourish every rep',
    description:
      'Protein-conscious bowls and salads with transparent macros keep daily training nutrition effortless.',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPt4-jXYwUlRdqA0IvGBacvSSAHLiLptm9EK-7YSjLrx1RS4Q_siJz3iW4JRO1uDd4pdmSP8CZehJ-PrZ5QoBXiFlfWzfFmEkGg0K8QxK-HxOxufvKoUsszvktdh23h_BF0uZuRfQr9HCEGufBCrJvENmZbHcFTSWM_1bk17KWITwuBcFHNZ1764jigdjqbExhfuBFDej1B8P-H1KRZNwupZqzNxQ9dkQrPrSE6cu9zdzciFgrsPnruH-W',
    videoSrc: '/assets/aistudio/Gym_3638f948.webm',
    alt: 'Fresh protein salad bowl for strength training',
  },
  {
    id: 'commutes',
    kicker: '04 · Workdays & Commutes',
    title: 'A better start, without the rush',
    description:
      'Zero prep needed — fresh doorstep delivery from 6:30 AM gives you back calm mornings.',
    poster:
      'https://lh3.googleusercontent.com/aida/ALJJyrDwQ1wSBN2Z7Brt7TBAcdVtykaNDTKd1eZismcZHpkvMKQXiK3OvsT5u4qHCRA4kpaWQugqYNO7g3sJjUJVmP9Zy-vbhh5dMziecTiNfOy-pPPC1RE5BCyhSuoCm60hbP0jd5wvxq9F7nJaEkeCMO6HDdXzyPOk3FPyWXR4sweBuyHdKIKdMGACVYQXsSvphT-0TZ6sruZpgsQCtMKX7Nb5WSar3lA6qvIZpKbLk4LyXz6VmA7MD1oAvb0HXw',
    videoSrc: '/assets/aistudio/Busy_people_e498fc30.webm',
    alt: 'Morning smoothie ready for calm commutes',
  },
];

export const MENU_DISHES: MenuDish[] = [
  {
    id: 'peanut-butter-oats',
    name: 'Peanut Butter Oats',
    subtitle: 'Peanut Butter Power Nuts Oats',
    category: 'breakfast',
    categoryLabel: 'BREAKFAST',
    protein: 19,
    kcal: 390,
    fiber: 8,
    price: 239,
    description:
      'Rolled oats soaked in coconut milk with roasted peanut butter, banana, and crunchy nuts for sustained energy.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDvg6_Pqqprht5w4CjMj01DuLjTS9919fel4XwleS3jFiOPdzlxy4n131-kGvYRLzXkbSYlQ0bOTSUGNWZSfRZvRxcmK8bfy3-2a576mQRLJfEhkF2o8c6-dQq70rhWl-fKy0vc7qaXmh5MWRzLOpsUNgGg5hR9nCUNEsB1aHR6tKmOVb9yGsThzV9n8MkmKxVcBQAXXoz4Sv8wkA3AcZ6w9-wJ3fvwbLCT_ouN9ZEY9xkki9csTtuMHmA',
    ingredients: [
      'Rolled oats',
      'Fresh coconut milk',
      'Unsweetened roasted peanut butter',
      'Ripe banana',
      'Roasted almonds & pumpkin seeds',
      'Dates syrup drizzle',
    ],
    benefits: [
      'Slow-release complex carbs',
      'Rich in healthy monounsaturated fats',
      'Zero refined sugar or dairy',
    ],
    servingNote: 'Chilled 350 ml jar · Includes complimentary nut-stuffed dates',
  },
  {
    id: 'chocolate-oats',
    name: 'Chocolate Oats',
    subtitle: 'Choco Bliss Bowl',
    category: 'breakfast',
    categoryLabel: 'BREAKFAST',
    protein: 24,
    kcal: 410,
    fiber: 9,
    price: 249,
    description:
      'Dark cacao, rolled oats, almond butter, and chia seeds rich in antioxidants, magnesium, and slow-release carbs.',
    image: INTRO_POSTER_URL,
    ingredients: [
      'Rolled oats',
      'Raw dark cacao powder',
      'Fresh coconut milk',
      'Creamy almond butter',
      'Hydrated chia seeds',
      'Cacao nibs & roasted hazelnuts',
    ],
    benefits: [
      'High antioxidant & magnesium profile',
      '24g sustaining protein per bowl',
      'Pre-run or post-workout recovery fuel',
    ],
    servingNote: 'Chilled 350 ml jar · Includes complimentary nut-stuffed dates',
  },
  {
    id: 'strawberry-oats',
    name: 'Strawberry Oats',
    subtitle: 'Creamy & Tasty',
    category: 'breakfast',
    categoryLabel: 'BREAKFAST',
    protein: 26,
    kcal: 360,
    fiber: 7,
    price: 269,
    description:
      'Fresh berries, strained yogurt, rolled oats, and crunchy granola packed with vitamin C and gut-friendly probiotics.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBBcX65VW7bI3KAHovYFD98sFltRtElTAfcnzch7Gvhdfs9XNC6leBPi8itWTL23OWSnwqftbITITUBfcNW-uzJZaf8R_0obGsk1mGSn7D1Djpey8b0-DRqy8ZHsGVybU_FzgUug_L99aPv00uByPE7sTo0qIcAFs-ptZzaCS0HbLc1-lRiDlODmOpa3yQAcwFonYtyotIOjPq0ZcE0gr1fcnCII8m0wjj-OpP5cfNe0TCmMJsW2PlEf-7DYQ',
    ingredients: [
      'Fresh strawberries & mixed berries',
      'Strained protein yogurt',
      'Whole rolled oats',
      'House-baked nutty granola',
      'Flaxseed meal',
      'Wild honey touch',
    ],
    benefits: [
      'Highest protein breakfast bowl (26g)',
      'Probiotics for morning gut health',
      'Bright vitamin C boost',
    ],
    servingNote: 'Chilled 350 ml jar · Includes complimentary nut-stuffed dates',
  },
  {
    id: 'chickpeas-toast',
    name: 'Chickpeas Multigrain Toast',
    subtitle: 'Protein-Packed Crunch',
    category: 'breakfast',
    categoryLabel: 'BREAKFAST',
    protein: 18,
    kcal: 350,
    fiber: 9,
    price: 229,
    description:
      'Spiced mashed chickpeas on toasted multigrain bread with herbs—high in plant protein, folate, and dietary fiber.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPt4-jXYwUlRdqA0IvGBacvSSAHLiLptm9EK-7YSjLrx1RS4Q_siJz3iW4JRO1uDd4pdmSP8CZehJ-PrZ5QoBXiFlfWzfFmEkGg0K8QxK-HxOxufvKoUsszvktdh23h_BF0uZuRfQr9HCEGufBCrJvENmZbHcFTSWM_1bk17KWITwuBcFHNZ1764jigdjqbExhfuBFDej1B8P-H1KRZNwupZqzNxQ9dkQrPrSE6cu9zdzciFgrsPnruH-W',
    ingredients: [
      'Artisan multigrain sourdough',
      'Slow-boiled chickpeas',
      'Cold-pressed olive oil',
      'Roasted cumin, lemon & coriander',
      'Microgreens & cherry tomatoes',
      'Toasted sesame seeds',
    ],
    benefits: [
      '100% plant-based savory fuel',
      '9g fiber for steady satiety',
      'Source of iron and folate',
    ],
    servingNote: '2 hearty toast slices packed separately for crunch',
  },
  {
    id: 'paneer-toast',
    name: 'Paneer Toast',
    subtitle: 'Savory Protein Toast',
    category: 'breakfast',
    categoryLabel: 'BREAKFAST',
    protein: 22,
    kcal: 370,
    fiber: 6,
    price: 249,
    description:
      'Herb-grilled paneer over toasted multigrain slices delivering slow-digesting casein protein and calcium.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrARA61Wd4QeTSO1zQR7hAQ7g4_EQkpRjz89-K-PSapEfavBeXoOoMmxdFjtKGvyhtkMEhJ9su0kzN-_rOWSL_n5gSYJ36HutXDlS2jWyRSG5IzwrVQgkwW8nH1XLgF3_fuwCDPRLbtqc83RWcYAMuAgLdnIQJdPnsiAIZrKPSnM2lg-lb3-rao0exEE5rRadp51SPjFfwId4zuULvuZEQ6ud3I6mC-vtn1kf3RDI3ZSwQbJFkE3h2qxTRs',
    ingredients: [
      'Low-fat farm paneer',
      'Toasted multigrain bread',
      'Fresh mint & oregano marinade',
      'Crunchy bell peppers & onion',
      'Cracked black pepper',
      'Flaxseed sprinkle',
    ],
    benefits: [
      'Slow-digesting casein protein (22g)',
      'Rich in bone-supporting calcium',
      'Balanced savory morning macros',
    ],
    servingNote: '2 hearty toast slices · Includes complimentary nut-stuffed dates',
  },
  {
    id: 'mediterranean-salad',
    name: 'Mediterranean Salad',
    subtitle: 'Fresh & Wholesome',
    category: 'salad',
    categoryLabel: 'SALAD',
    protein: 15,
    kcal: 320,
    fiber: 10,
    price: 279,
    description:
      'Crisp greens, cucumber, olives, and spiced chickpeas dressed lightly for heart-healthy fats and micronutrients.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPt4-jXYwUlRdqA0IvGBacvSSAHLiLptm9EK-7YSjLrx1RS4Q_siJz3iW4JRO1uDd4pdmSP8CZehJ-PrZ5QoBXiFlfWzfFmEkGg0K8QxK-HxOxufvKoUsszvktdh23h_BF0uZuRfQr9HCEGufBCrJvENmZbHcFTSWM_1bk17KWITwuBcFHNZ1764jigdjqbExhfuBFDej1B8P-H1KRZNwupZqzNxQ9dkQrPrSE6cu9zdzciFgrsPnruH-W',
    ingredients: [
      'Hydroponic romaine & baby spinach',
      'English cucumber & cherry tomatoes',
      'Kalamata olives',
      'Spiced roasted chickpeas',
      'Herb quinoa base',
      'Lemon extra-virgin olive oil dressing',
    ],
    benefits: [
      'Highest fiber bowl on the menu (10g)',
      'Heart-healthy polyphenols',
      'Light yet filling midday or morning bowl',
    ],
    servingNote: '400g fresh box · Dressing sealed on the side',
  },
  {
    id: 'italian-salad',
    name: 'Italian Salad',
    subtitle: 'Herbed Garden Crunch',
    category: 'salad',
    categoryLabel: 'SALAD',
    protein: 14,
    kcal: 300,
    fiber: 9,
    price: 259,
    description:
      'Garden vegetables, sprouted greens, and Italian herbs rich in potassium, vitamin K, and plant fiber.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrARA61Wd4QeTSO1zQR7hAQ7g4_EQkpRjz89-K-PSapEfavBeXoOoMmxdFjtKGvyhtkMEhJ9su0kzN-_rOWSL_n5gSYJ36HutXDlS2jWyRSG5IzwrVQgkwW8nH1XLgF3_fuwCDPRLbtqc83RWcYAMuAgLdnIQJdPnsiAIZrKPSnM2lg-lb3-rao0exEE5rRadp51SPjFfwId4zuULvuZEQ6ud3I6mC-vtn1kf3RDI3ZSwQbJFkE3h2qxTRs',
    ingredients: [
      'Crisp garden greens & rocket',
      'Sprouted moong & chickpea mix',
      'Roasted zucchini & bell peppers',
      'Basil, thyme & oregano blend',
      'Sunflower seeds',
      'Aged balsamic vinaigrette',
    ],
    benefits: [
      'Rich in vitamin K & potassium',
      'Enzyme-active live sprouts',
      'Crisp, refreshing 300 kcal bowl',
    ],
    servingNote: '380g fresh box · Dressing sealed on the side',
  },
  {
    id: 'ragi-shake',
    name: 'Ragi Shake',
    subtitle: 'Calcium & Iron Rich',
    category: 'smoothies',
    categoryLabel: 'SMOOTHIES',
    protein: 16,
    kcal: 260,
    fiber: 6,
    price: 199,
    description:
      'Sprouted finger millet blended with coconut milk and dates—high in natural calcium, iron, and complex carbs.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDwQ1wSBN2Z7Brt7TBAcdVtykaNDTKd1eZismcZHpkvMKQXiK3OvsT5u4qHCRA4kpaWQugqYNO7g3sJjUJVmP9Zy-vbhh5dMziecTiNfOy-pPPC1RE5BCyhSuoCm60hbP0jd5wvxq9F7nJaEkeCMO6HDdXzyPOk3FPyWXR4sweBuyHdKIKdMGACVYQXsSvphT-0TZ6sruZpgsQCtMKX7Nb5WSar3lA6qvIZpKbLk4LyXz6VmA7MD1oAvb0HXw',
    ingredients: [
      'Sprouted organic ragi (finger millet)',
      'Fresh coconut milk',
      'Seedless Medjool dates',
      'Hint of green cardamom',
      'Roasted almond blend',
      'Pinch of rock salt',
    ],
    benefits: [
      'Naturally rich in calcium & iron',
      'Low glycemic sustained energy',
      'Great for post-run replenishment',
    ],
    servingNote: '300 ml chilled glass bottle · Zero refined sugar',
  },
  {
    id: 'chocolate-shake',
    name: 'Chocolate Shake',
    subtitle: 'Rich Cacao Protein',
    category: 'smoothies',
    categoryLabel: 'SMOOTHIES',
    protein: 20,
    kcal: 310,
    fiber: 5,
    price: 219,
    description:
      'Velvety dark cacao and coconut milk shake providing post-workout protein and natural electrolytes.',
    image: INTRO_POSTER_URL,
    ingredients: [
      'Dutch-processed dark cacao',
      'Fresh coconut milk',
      'Plant protein blend',
      'Frozen banana',
      'Medjool dates',
      'Pinch of sea salt',
    ],
    benefits: [
      '20g smooth post-workout protein',
      'Electrolyte support from coconut milk',
      'Tastes like a treat without guilt',
    ],
    servingNote: '300 ml chilled glass bottle · Shake well before sipping',
  },
  {
    id: 'abc-juice',
    name: 'ABC Fresh Juice',
    subtitle: 'Apple, Beetroot & Carrot',
    category: 'juices',
    categoryLabel: 'JUICES',
    protein: 4,
    kcal: 140,
    fiber: 3,
    price: 169,
    description:
      'Cold-pressed apple, beetroot, and carrot loaded with beta-carotene, nitrates for stamina, and vitamin A.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBHJMgIi7Ei0rKY6-rYicKFRy54E9K8pK-68Sb9xorLeUB08pzWYfYneWVPTyHzzXlrSziplKZdintwEVGM1et2ql-ujqvMw5SVYNzcV1x0JxVOOK0Q4KV4eEJa-I0Tl8NtgoaLAJkMrI62dKTPj4ORiAjW-zsZ7pBwqk8rLsxq_uRTMzrV3W-yszQkEYNsR0p5-BldehenaejpJ_J-JIHFHa2eaDavyjpWZ1QTVU54HxBmQdpncZNJeVXx2KM-5Q',
    ingredients: [
      'Cold-pressed red apple',
      'Fresh ruby beetroot',
      'Sweet orange carrot',
      'Fresh ginger thumb',
      'Squeeze of lime',
    ],
    benefits: [
      'Natural nitrates support running stamina',
      'High beta-carotene & vitamin A',
      'Pressed cold at 5 AM with zero water added',
    ],
    servingNote: '250 ml chilled glass bottle · Best consumed within 6 hours',
  },
  {
    id: 'green-juice',
    name: 'Green Juice',
    subtitle: 'Detox & Micronutrients',
    category: 'juices',
    categoryLabel: 'JUICES',
    protein: 4,
    kcal: 120,
    fiber: 3,
    price: 179,
    description:
      'Fresh kale, cucumber, green apple, and ginger packed with chlorophyll, vitamin C, and hydrating electrolytes.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBX-6xm2o6MjvTrJHuD0WqixpZ4DkVsxx6pcMmcnse51EF4RMm6z8XxlP_8ku5MPYEHMF3O5jB_-K9d1YeTtWMO9q8SlseG-5-6-4XFlwlhuwpZfgQ_-461-J594iylsY-8-e7rirTo86XDF9Cp2HG_ykZjBTJUB3syEbe19SQRpV9MJMTs2F0zUs1OkU2mHsR6PzNvoZ5r0k-ELZdVWqBTK6yUTCiz6f3Qd-KXcZslCa-ZBfKt-bccH_Y',
    ingredients: [
      'Organic kale & spinach',
      'Hydrating cucumber',
      'Crisp green apple',
      'Fresh ginger root',
      'Lemon juice & mint leaves',
    ],
    benefits: [
      'Ultra-hydrating morning electrolytes',
      'Chlorophyll and vitamin C boost',
      'Crisp, clean 120 kcal refresh',
    ],
    servingNote: '250 ml chilled glass bottle · Best consumed cold',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is',
    question: 'What is Jog & Eat?',
    answer:
      'Jog & Eat is a Bangalore-based healthy breakfast subscription and kitchen serving fresh overnight oats, smoothies, cold-pressed juices, and salads for busy professionals, athletes, and fitness lovers.',
  },
  {
    id: 'who-for',
    question: 'Who is Jog & Eat for?',
    answer:
      'Our plans are crafted for residential communities, runners and athletes, gym-goers, and busy professionals who want a balanced, coconut-milk-based breakfast without morning kitchen prep.',
  },
  {
    id: 'options',
    question: 'What food options are available?',
    answer:
      'We offer Oats & Toasts, Smoothies, Cold-Pressed Juices, and Fresh Salads—plus complimentary nut-stuffed dates with every order.',
  },
  {
    id: 'tracker',
    question: 'Can I track calories and protein?',
    answer:
      'Yes! Use our interactive Calorie & Protein Tracker above to set your daily goal, log items straight from our menu, or add custom foods to see how much remains.',
  },
  {
    id: 'order',
    question: 'How can I place an order?',
    answer:
      'Use the Enquire form below to request a weekday subscription, bulk office order, or tasting box, and our Bangalore team will confirm your morning slot.',
  },
];

export const FILTER_OPTIONS: { value: MenuFilter; label: string }[] = [
  { value: 'all', label: `All (${MENU_DISHES.length})` },
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'salad', label: 'Salads' },
  { value: 'smoothies', label: 'Smoothies' },
  { value: 'juices', label: 'Juices' },
];
