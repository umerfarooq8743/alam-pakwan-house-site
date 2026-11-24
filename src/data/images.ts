/**
 * Licensed representative photography (Unsplash licence), carried over from the
 * original Alam Pakwan House project. These are NOT photos of the business's own
 * food or events, and the site labels them as representative. Replace with real
 * photos by adding files to /public/images and updating this map.
 */
export interface StockImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  source: string;
}

export const IMAGES = {
  "hero-biryani-pan": { src: "/images/hero-biryani-pan.webp", width: 1600, height: 2263, alt: "Biryani served in a dark pan", source: "https://unsplash.com/photos/VqEE8NtXn7Y" },
  "biryani-plate": { src: "/images/biryani-plate.webp", width: 1600, height: 2400, alt: "Plate of biryani garnished with mint", source: "https://unsplash.com/photos/q29oNjt3sEQ" },
  "biryani-festive": { src: "/images/biryani-festive.webp", width: 1600, height: 1066, alt: "Biryani platter on a festive red cloth", source: "https://unsplash.com/photos/j9lowNcnl04" },
  "biryani-classic": { src: "/images/biryani-classic.webp", width: 1600, height: 2400, alt: "Biryani on a white plate", source: "https://unsplash.com/photos/0j4bisyPo3M" },
  "biryani-bowl": { src: "/images/biryani-bowl.webp", width: 1600, height: 1822, alt: "Biryani in a brass bowl", source: "https://unsplash.com/photos/o5XB6XwTb1I" },
  "pulao-bowl": { src: "/images/pulao-bowl.webp", width: 1600, height: 1045, alt: "Chicken pulao in a white bowl", source: "https://unsplash.com/photos/ysmeQt1dzcw" },
  "karahi": { src: "/images/karahi.webp", width: 1600, height: 1600, alt: "Chicken karahi in a steel karahi", source: "https://unsplash.com/photos/7-TOCB28rms" },
  "mutton-karahi": { src: "/images/mutton-karahi.webp", width: 1600, height: 2323, alt: "Karahi with naan", source: "https://unsplash.com/photos/POFG828-GQc" },
  "qorma": { src: "/images/qorma.webp", width: 1600, height: 2400, alt: "Rich qorma served with rice", source: "https://unsplash.com/photos/X0ZSsFr3M-4" },
  "chicken-curry": { src: "/images/chicken-curry.webp", width: 1600, height: 1600, alt: "Chicken curry next to rice", source: "https://unsplash.com/photos/tsQhEvzU6MQ" },
  "curry-pot": { src: "/images/curry-pot.webp", width: 1600, height: 2134, alt: "Curry in a cooking pot topped with coriander", source: "https://unsplash.com/photos/eEWlcfydzQ4" },
  "nihari": { src: "/images/nihari.webp", width: 1600, height: 2400, alt: "Slow-cooked meat curry with rice and onions", source: "https://unsplash.com/photos/3OMLWzkkt0Y" },
  "seekh-kabab": { src: "/images/seekh-kabab.webp", width: 1600, height: 1600, alt: "Seekh kababs with salad and lemon", source: "https://unsplash.com/photos/-b6-5AfZn6M" },
  "bbq-grill": { src: "/images/bbq-grill.webp", width: 1600, height: 978, alt: "Skewers grilling over charcoal", source: "https://unsplash.com/photos/uIiMSu88RZQ" },
  "grill-platter": { src: "/images/grill-platter.webp", width: 1600, height: 2400, alt: "Grilled meat and vegetable platter", source: "https://unsplash.com/photos/UC0HZdUitWY" },
  "tikka-naan": { src: "/images/tikka-naan.webp", width: 1600, height: 1066, alt: "Tandoori chicken with naan and chutney", source: "https://unsplash.com/photos/Xns5s92Ipcc" },
  "naan": { src: "/images/naan.webp", width: 1600, height: 1071, alt: "Fresh naan on a wooden board", source: "https://unsplash.com/photos/cnktbiZJICw" },
  "gulab-jamun": { src: "/images/gulab-jamun.webp", width: 1600, height: 1066, alt: "Gulab jamun being fried in a karahi", source: "https://unsplash.com/photos/uwu2ZLDmX8k" },
  "sweets-display": { src: "/images/sweets-display.webp", width: 1600, height: 2134, alt: "Assorted traditional sweets", source: "https://unsplash.com/photos/3zgia9k593w" },
  "thali": { src: "/images/thali.webp", width: 1600, height: 1200, alt: "Silver platter with rice, curries and bread", source: "https://unsplash.com/photos/dncjnYtmWHo" },
  "table-spread": { src: "/images/table-spread.webp", width: 1600, height: 2400, alt: "Table spread of bowls of food", source: "https://unsplash.com/photos/FsmOEIRJMeA" },
  "buffet-chafing": { src: "/images/buffet-chafing.webp", width: 1600, height: 1066, alt: "Buffet table with chafing dishes", source: "https://unsplash.com/photos/SiwrpBnxDww" },
  "buffet-domes": { src: "/images/buffet-domes.webp", width: 1600, height: 1066, alt: "Buffet with covered dishes and plates", source: "https://unsplash.com/photos/YbnJXb076do" },
  "buffet-line": { src: "/images/buffet-line.webp", width: 1600, height: 2134, alt: "Warm-lit buffet line", source: "https://unsplash.com/photos/QoH5d7E0jCk" },
  "buffet-meats": { src: "/images/buffet-meats.webp", width: 1600, height: 1200, alt: "Grilled meats in buffet trays", source: "https://unsplash.com/photos/OQ1g_1m8Mb0" },
  "biryani-handi": { src: "/images/biryani-handi.webp", width: 1600, height: 1066, alt: "Biryani in a clay handi with raita", source: "https://unsplash.com/photos/seJrQGuPJKw" },
  "biryani-sindhi": { src: "/images/biryani-sindhi.webp", width: 1600, height: 1537, alt: "Biryani with egg, onion rings and raita", source: "https://unsplash.com/photos/bwTa5rI5-jM" },
  "biryani-matka": { src: "/images/biryani-matka.webp", width: 1600, height: 1066, alt: "Biryani served in a clay matka", source: "https://unsplash.com/photos/tPI0nbTSMJY" },
  "biryani-platter": { src: "/images/biryani-platter.webp", width: 1600, height: 1600, alt: "Large platter of biryani", source: "https://unsplash.com/photos/YYr8yyr3U34" },
  "pulao-plate": { src: "/images/pulao-plate.webp", width: 1600, height: 900, alt: "Pulao with meat on a plate", source: "https://unsplash.com/photos/JrXbNQoizfc" },
  "biryani-spread": { src: "/images/biryani-spread.webp", width: 1600, height: 1066, alt: "Biryani spread with sides", source: "https://unsplash.com/photos/xL0uEoH7L9E" },
  "biryani-sides": { src: "/images/biryani-sides.webp", width: 1600, height: 1066, alt: "Biryani plate with chutney and salad", source: "https://unsplash.com/photos/OWnsckZyDAE" },
  "samosa": { src: "/images/samosa.webp", width: 1600, height: 1066, alt: "Golden samosas with green chilli", source: "https://unsplash.com/photos/8T9AVksyt7s" },
  "samosa-tray": { src: "/images/samosa-tray.webp", width: 1600, height: 1204, alt: "Samosas on a wooden tray with chutneys", source: "https://unsplash.com/photos/oUIPGCBx2OI" },
  "pakora-veg": { src: "/images/pakora-veg.webp", width: 1600, height: 900, alt: "Golden pakoras", source: "https://unsplash.com/photos/inz8vyeEumY" },
  "pakora-chicken": { src: "/images/pakora-chicken.webp", width: 1600, height: 900, alt: "Crispy chicken pakoras in a strainer", source: "https://unsplash.com/photos/AYMjfwDjePk" },
  "chicken-broast": { src: "/images/chicken-broast.webp", width: 1600, height: 2400, alt: "Crispy fried chicken pieces", source: "https://unsplash.com/photos/FmY02gsUk2M" },
  "fried-fish": { src: "/images/fried-fish.webp", width: 1600, height: 1066, alt: "Golden fried fish", source: "https://unsplash.com/photos/Z0eTfWkK6PY" },
  "masala-fish": { src: "/images/masala-fish.webp", width: 1600, height: 2845, alt: "Whole masala fried fish", source: "https://unsplash.com/photos/dQrFv4fQUhE" },
  "snack-platter": { src: "/images/snack-platter.webp", width: 1600, height: 1067, alt: "Platter of samosas, pakoras and fried snacks", source: "https://unsplash.com/photos/s1oeDawprxI" },
  "fried-platter": { src: "/images/fried-platter.webp", width: 1600, height: 1196, alt: "Assorted fried snacks platter", source: "https://unsplash.com/photos/eG4_307Q_0c" },
  "chicken-tikka-leg": { src: "/images/chicken-tikka-leg.webp", width: 1600, height: 1060, alt: "Chicken tikka leg piece", source: "https://unsplash.com/photos/M0SGPmTIOrc" },
  "malai-boti": { src: "/images/malai-boti.webp", width: 1600, height: 2400, alt: "Grilled skewers with rice and naan", source: "https://unsplash.com/photos/0hnVMVaDaNM" },
  "bihari-boti": { src: "/images/bihari-boti.webp", width: 1600, height: 1066, alt: "Grilled meat skewers on a platter", source: "https://unsplash.com/photos/somKa7kuAmQ" },
  "hariyali-tikka": { src: "/images/hariyali-tikka.webp", width: 1600, height: 2134, alt: "Green-marinated grilled chicken with chutney", source: "https://unsplash.com/photos/R25pvpErlsI" },
  "bbq-platter": { src: "/images/bbq-platter.webp", width: 1600, height: 1066, alt: "Platter of assorted grilled meats", source: "https://unsplash.com/photos/o__sIR_14dA" },
  "chicken-makhni": { src: "/images/chicken-makhni.webp", width: 1600, height: 1066, alt: "Creamy chicken curry with naan", source: "https://unsplash.com/photos/ChM5be5nhis" },
  "jalebi": { src: "/images/jalebi.webp", width: 1600, height: 2236, alt: "Jalebi with rose and pistachio", source: "https://unsplash.com/photos/GWgrqDGxvRA" },
  "jalebi-stall": { src: "/images/jalebi-stall.webp", width: 1600, height: 2134, alt: "Stacks of jalebi", source: "https://unsplash.com/photos/K6ZduGK1WPo" },
  "gajar-halwa": { src: "/images/gajar-halwa.webp", width: 1600, height: 2396, alt: "Halwa on a gold plate", source: "https://unsplash.com/photos/Q5mPPGld5Zk" },
  "ras-malai": { src: "/images/ras-malai.webp", width: 1600, height: 1200, alt: "Ras malai topped with pistachios", source: "https://unsplash.com/photos/kOWqljqrEdM" },
  "chai": { src: "/images/chai.webp", width: 1600, height: 2400, alt: "Cup of doodh patti chai with spices", source: "https://unsplash.com/photos/P5wfT_V3OmE" },
  "kashmiri-chai": { src: "/images/kashmiri-chai.webp", width: 1600, height: 2400, alt: "Pink tea topped with nuts", source: "https://unsplash.com/photos/CBwoyP69nAU" },
  "coffee": { src: "/images/coffee.webp", width: 1600, height: 895, alt: "Cup of coffee with latte art", source: "https://unsplash.com/photos/nzyzAUsbV0M" },
  "mint-margarita": { src: "/images/mint-margarita.webp", width: 1600, height: 2390, alt: "Mint and lime drink with ice", source: "https://unsplash.com/photos/xzUnX1k-tq4" },
  "mint-lemonade": { src: "/images/mint-lemonade.webp", width: 1600, height: 2134, alt: "Mint lemonade in a glass", source: "https://unsplash.com/photos/j8GBWTZ4GAw" },
  "lemonade": { src: "/images/lemonade.webp", width: 1600, height: 2400, alt: "Fresh lemonade with mint", source: "https://unsplash.com/photos/cLmCH3aygHk" },
  "orange-juice": { src: "/images/orange-juice.webp", width: 1600, height: 2400, alt: "Fresh orange juice", source: "https://unsplash.com/photos/kkrXVKK-jhg" },
  "mango-shake": { src: "/images/mango-shake.webp", width: 1600, height: 2400, alt: "Mango shake with fresh mango", source: "https://unsplash.com/photos/KlVIYmGVRQ8" },
  "fresh-juices": { src: "/images/fresh-juices.webp", width: 1600, height: 1202, alt: "Fresh fruit juices", source: "https://unsplash.com/photos/U4QkDQW84sg" },
  "dal-bowls": { src: "/images/dal-bowls.webp", width: 1600, height: 1066, alt: "Bowls of lentils and curries", source: "https://unsplash.com/photos/3aONsy-jVQk" },
  "haleem": { src: "/images/haleem.webp", width: 1600, height: 2400, alt: "Haleem in a clay pot topped with fried onions", source: "https://unsplash.com/photos/epEr6ewYufY" },
  "zarda": { src: "/images/zarda.webp", width: 1600, height: 1600, alt: "Sweet saffron rice with nuts and cherries", source: "https://unsplash.com/photos/VGJP0mWGbw8" },
  "kheer": { src: "/images/kheer.webp", width: 1600, height: 1066, alt: "Creamy rice kheer with a marigold garland", source: "https://unsplash.com/photos/9Gm-wNAaWzg" },
  "raita": { src: "/images/raita.webp", width: 1600, height: 2400, alt: "Cucumber and onion in yogurt", source: "https://unsplash.com/photos/xxFlRFNsBoU" },
  "salad": { src: "/images/salad.webp", width: 1600, height: 1066, alt: "Fresh tomato and cucumber salad", source: "https://unsplash.com/photos/tJ6dWYTzlwU" },
  "tandoori-chicken": { src: "/images/tandoori-chicken.webp", width: 1600, height: 2400, alt: "Whole tandoori chicken", source: "https://unsplash.com/photos/jyrr5cYKwao" },
  "aloo-paratha": { src: "/images/aloo-paratha.webp", width: 1600, height: 1600, alt: "Stuffed paratha with fresh coriander", source: "https://unsplash.com/photos/uOcFC1NH5h0" },
  "paratha": { src: "/images/paratha.webp", width: 1600, height: 1600, alt: "Paratha cut into wedges with yoghurt and pickle", source: "https://unsplash.com/photos/TZofwAeWlpA" },
  "papri-chaat": { src: "/images/papri-chaat.webp", width: 1600, height: 1233, alt: "Papri chaat with yoghurt, chutney and sev", source: "https://unsplash.com/photos/vG4rWkykIyk" },
  "chana-chaat": { src: "/images/chana-chaat.webp", width: 1600, height: 2843, alt: "Chana chaat with onion, tomato and coriander", source: "https://unsplash.com/photos/DHiil-gDSLA" },
  "dahi-chaat": { src: "/images/dahi-chaat.webp", width: 1600, height: 2134, alt: "Dahi chaat with green chutney", source: "https://unsplash.com/photos/_JvzS0ZX17Q" },
  "doodh-sharbat": { src: "/images/doodh-sharbat.webp", width: 1600, height: 1000, alt: "Chilled milk with rose syrup", source: "https://unsplash.com/photos/yiknrx7jBlE" },
  "fruit-chaat": { src: "/images/fruit-chaat.webp", width: 1600, height: 2134, alt: "Fresh mixed fruit with mint", source: "https://unsplash.com/photos/DvrUdI-y3Dw" },
  "lassi": { src: "/images/lassi.webp", width: 1600, height: 2400, alt: "Lassi in a clay kulhad", source: "https://unsplash.com/photos/T6S7L4DoeDY" },
  "achar-gosht": { src: "/images/achar-gosht.webp", width: 1600, height: 2400, alt: "Spicy meat curry in a bowl", source: "https://unsplash.com/photos/al9eh9QkdPA" },
  "mutton-handi": { src: "/images/mutton-handi.webp", width: 1600, height: 890, alt: "Rich meat curry in a handi", source: "https://unsplash.com/photos/Y8D0t9baHJw" },
  "aloo-gosht": { src: "/images/aloo-gosht.webp", width: 1600, height: 1060, alt: "Meat and potato curry with coriander", source: "https://unsplash.com/photos/SE-U18vg5Hw" },
  "chicken-handi": { src: "/images/chicken-handi.webp", width: 1600, height: 2400, alt: "Chicken curry in a copper handi", source: "https://unsplash.com/photos/Cz5nR1hP08w" },
} as const satisfies Record<string, StockImage>;

export type ImageKey = keyof typeof IMAGES;
export const img = (k: ImageKey): StockImage => IMAGES[k];
