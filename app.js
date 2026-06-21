const cuisines = [
  {
    slug: "myanmar",
    country: "Myanmar / Burma",
    region: "Southeast Asia",
    accent: "#2f7f6f",
    image: "./assets/real/myanmar.jpg",
    fallbackImage: "./assets/myanmar.png",
    origin: { label: "Myanmar", lat: 21.9162, lng: 95.956 },
    dish: {
      name: "Lahpet thoke / tea leaf salad",
      description: "发酵茶叶沙拉，是 Burmese 菜里最有辨识度的开胃菜之一。",
      taste: "酸、咸、微苦和坚果香并存，口感有茶叶的韧、炸豆的脆和青菜的清爽。",
      ingredients: "发酵茶叶、卷心菜或番茄、炸豆、花生、芝麻、蒜油、青柠、辣椒。",
    },
    why: "Burmese 在湾区基础很强，适合从茶叶沙拉、mohinga 和咖喱面开始。",
    restaurants: [
      { name: "Burma Superstar", city: "San Francisco", rating: 4.6, reviews: 3917, note: "Clement St 老牌，第一次吃 Burmese 很稳。", query: "Burma Superstar 309 Clement St San Francisco", lat: 37.7825, lng: -122.4626 },
      { name: "Teni East Kitchen", city: "Oakland", rating: 4.6, reviews: 460, note: "East Bay 口碑高，风格更现代。", query: "Teni East Kitchen Oakland", lat: 37.8274, lng: -122.2572 },
      { name: "Burma Love", city: "San Francisco", rating: 4.5, reviews: 2250, note: "Mission 交通方便，适合聚餐。", query: "Burma Love 211 Valencia St San Francisco", lat: 37.7699, lng: -122.422 },
      { name: "Mandalay", city: "San Francisco", rating: 4.4, reviews: 1330, note: "1980s 起家的经典店。", query: "Mandalay Restaurant 4348 California St San Francisco", lat: 37.7848, lng: -122.4653 },
    ],
  },
  {
    slug: "ethiopia-eritrea",
    country: "Ethiopia / Eritrea",
    region: "Africa",
    accent: "#9a4b32",
    image: "./assets/real/ethiopia-eritrea.jpg",
    fallbackImage: "./assets/ethiopia-eritrea.png",
    origin: { label: "Horn of Africa", lat: 11.5, lng: 39.5 },
    dish: {
      name: "Injera combo",
      description: "用酸香 teff 发酵薄饼 injera 托住多种炖菜，用手撕饼蘸着吃。",
      taste: "酸香、香料感强，berbere 带暖辣；豆泥和炖肉让整体厚实但不油腻。",
      ingredients: "teff injera、扁豆、鹰嘴豆、牛肉或鸡肉炖菜、berbere、niter kibbeh、青菜。",
    },
    why: "Oakland 和 San Jose 的 East African 餐厅密度高，素食和肉食都容易点。",
    restaurants: [
      { name: "Café Colucci", city: "Oakland", rating: 4.5, reviews: 916, note: "Oakland 经典 Ethiopian。", query: "Cafe Colucci Oakland", lat: 37.8428, lng: -122.2848 },
      { name: "Asmara Restaurant", city: "Oakland", rating: 4.6, reviews: 453, note: "Eritrean 菜，适合 injera 拼盘。", query: "Asmara Restaurant Oakland Telegraph Ave", lat: 37.8375, lng: -122.2624 },
      { name: "Zeni", city: "San Jose", rating: 4.4, reviews: 1508, note: "South Bay 大评论量选择。", query: "Zeni Ethiopian Restaurant San Jose", lat: 37.3003, lng: -121.9849 },
      { name: "House of Tadu", city: "San Francisco", rating: 4.4, reviews: 811, note: "SF 市区更方便。", query: "House of Tadu Ethiopian Kitchen San Francisco", lat: 37.7745, lng: -122.3905 },
    ],
  },
  {
    slug: "afghanistan",
    country: "Afghanistan",
    region: "South / Central Asia",
    accent: "#5b7d92",
    image: "./assets/real/afghanistan.jpg",
    fallbackImage: "./assets/afghanistan.png",
    origin: { label: "Afghanistan", lat: 33.9391, lng: 67.71 },
    dish: {
      name: "Kabuli pulao",
      description: "节庆感很强的 Afghan 抓饭，常搭配烤肉或羊肉。",
      taste: "甜咸平衡，米饭有肉汁和香料香，胡萝卜与葡萄干带柔和甜味。",
      ingredients: "basmati rice、羊肉或牛肉、胡萝卜、葡萄干、杏仁、孜然、豆蔻。",
    },
    why: "湾区 Afghan 菜从 Fremont 到 Peninsula 都有老店，新店 Jaji 也值得关注。",
    restaurants: [
      { name: "Kabul Afghan Cuisine", city: "San Carlos", rating: 4.6, reviews: 1396, note: "Peninsula 老牌，评分和评论量都强。", query: "Kabul Afghan Cuisine San Carlos", lat: 37.5145, lng: -122.2631 },
      { name: "Jaji", city: "Oakland", rating: 4.5, reviews: 159, note: "新派 Afghan，适合想吃更精致菜单。", query: "Jaji Oakland Afghan restaurant", lat: 37.8131, lng: -122.2674 },
      { name: "DeAfghanan Cuisine", city: "Fremont", rating: 4.3, reviews: 887, note: "Fremont 经典 halal Afghan。", query: "DeAfghanan Cuisine Fremont", lat: 37.5591, lng: -122.0103 },
    ],
  },
  {
    slug: "pakistan",
    country: "Pakistan",
    region: "South / Central Asia",
    accent: "#315a43",
    image: "./assets/real/pakistan.jpg",
    fallbackImage: "./assets/pakistan.png",
    origin: { label: "Pakistan", lat: 30.3753, lng: 69.3451 },
    dish: {
      name: "Nihari",
      description: "慢炖牛肉或羊肉浓汤，常作为 Pakistani comfort food。",
      taste: "厚、暖、辛香，姜和 garam masala 明显，辣度通常比 Indian butter curry 更直接。",
      ingredients: "牛腱或羊肉、姜、蒜、辣椒、garam masala、小麦粉或骨汤、香菜、青柠。",
    },
    why: "Zareen’s 评论量非常大，Pakwan 更 casual，适合 kebab、naan 和 curry。",
    restaurants: [
      { name: "Zareen’s", city: "Palo Alto", rating: 4.5, reviews: 5538, note: "Peninsula 名店，排队也常见。", query: "Zareen's Palo Alto", lat: 37.4267, lng: -122.1452 },
      { name: "Pakwan Restaurant", city: "San Francisco", rating: 4.3, reviews: 1930, note: "SF 经典 casual Pakistani。", query: "Pakwan Restaurant 3182 16th St San Francisco", lat: 37.7648, lng: -122.4237 },
    ],
  },
  {
    slug: "peru",
    country: "Peru",
    region: "Latin America",
    accent: "#d74834",
    image: "./assets/real/peru.jpg",
    fallbackImage: "./assets/peru.png",
    origin: { label: "Peru", lat: -9.19, lng: -75.0152 },
    dish: {
      name: "Ceviche",
      description: "用柑橘汁“腌熟”海鲜，是 Peruvian 菜最鲜明的入口。",
      taste: "酸亮、清爽、带海鲜甜味，ají 辣椒提供果香和轻微辣度。",
      ingredients: "白身鱼或海鲜、青柠、红洋葱、cilantro、ají amarillo 或 rocoto、玉米、红薯。",
    },
    why: "从高端海鲜到 neighborhood spot 都有，La Mar 和 El Mono 是优先级最高的两类。",
    restaurants: [
      { name: "La Mar Cocina Peruana", city: "San Francisco", rating: 4.5, reviews: 4897, note: "Embarcadero 海鲜向，高预算首选。", query: "La Mar Cocina Peruana San Francisco", lat: 37.7975, lng: -122.3955 },
      { name: "El Mono", city: "El Cerrito", rating: 4.5, reviews: 1638, note: "East Bay 高分 Peruvian。", query: "El Mono Fresh Flavors of Peru El Cerrito", lat: 37.9248, lng: -122.3166 },
      { name: "Limón", city: "San Francisco", rating: 4.3, reviews: 2083, note: "Valencia St 聚餐方便。", query: "Limon 524 Valencia St San Francisco", lat: 37.7646, lng: -122.4218 },
    ],
  },
  {
    slug: "philippines",
    country: "Philippines",
    region: "Southeast Asia",
    accent: "#285d78",
    image: "./assets/real/philippines.jpg",
    fallbackImage: "./assets/philippines.png",
    origin: { label: "Philippines", lat: 12.8797, lng: 121.774 },
    dish: {
      name: "Sisig",
      description: "铁板切碎猪肉菜，常加蛋和 calamansi，是 Filipino pulutan 代表。",
      taste: "咸香、焦脆、油脂感强，calamansi 或醋带酸，辣椒让后味更醒。",
      ingredients: "猪脸肉或五花、洋葱、辣椒、calamansi、鸡蛋、肝酱或 mayo 变体。",
    },
    why: "FOB Kitchen 更家常热闹，Abacá 则是更现代的 Filipino-Californian。",
    restaurants: [
      { name: "FOB Kitchen", city: "Oakland", rating: 4.5, reviews: 498, note: "Oakland 高口碑 Filipino。", query: "FOB Kitchen Oakland", lat: 37.8377, lng: -122.2622 },
      { name: "Abacá", city: "San Francisco", rating: 4.3, reviews: 776, note: "Michelin Guide 收录，风格更精致。", query: "Abaca Filipino Restaurant San Francisco", lat: 37.806, lng: -122.4171 },
    ],
  },
  {
    slug: "guam-chamorro",
    country: "Guam / Chamorro",
    region: "Pacific",
    accent: "#d04d3f",
    image: "./assets/real/guam-chamorro.jpg",
    fallbackImage: "./assets/guam-chamorro.png",
    origin: { label: "Guam / Mariana Islands", lat: 13.4443, lng: 144.7937 },
    dish: {
      name: "Chicken kelaguen",
      description: "Chamorro 冷拌鸡肉或海鲜，常配 red rice 和烤肉。",
      taste: "柠檬酸香、椰子清甜、辣椒直接，整体比想象中更清爽。",
      ingredients: "烤鸡或鱼、柠檬汁、椰丝、scallion、辣椒、red rice、finadene 酱。",
    },
    why: "Guam 不是主权国家，但 Chamorro 菜在湾区非常少见，Prubechu 值得单列。",
    restaurants: [
      { name: "Prubechu", city: "San Francisco", rating: 4.6, reviews: 541, note: "湾区 Chamorro 首选，适合多人分食。", query: "Prubechu San Francisco", lat: 37.7613, lng: -122.4193 },
    ],
  },
  {
    slug: "laos",
    country: "Laos",
    region: "Southeast Asia",
    accent: "#77a552",
    image: "./assets/real/laos.jpg",
    fallbackImage: "./assets/laos.png",
    origin: { label: "Laos", lat: 19.8563, lng: 102.4955 },
    dish: {
      name: "Larb with sticky rice",
      description: "碎肉或蘑菇香草沙拉，通常配糯米团一起吃。",
      taste: "酸、咸、辣、草本香很鲜明，烤米粉带坚果感和颗粒感。",
      ingredients: "碎肉或蘑菇、鱼露、青柠、薄荷、cilantro、辣椒、khao khua、糯米。",
    },
    why: "Oakland 两家经典店很稳，Concord 的 Spicy Joi 更偏 Lao street food。",
    restaurants: [
      { name: "Vientian Cafe", city: "Oakland", rating: 4.5, reviews: 592, note: "Oakland Lao/Thai 老口碑。", query: "Vientian Cafe Oakland", lat: 37.7874, lng: -122.2058 },
      { name: "Champa Garden", city: "Oakland", rating: 4.5, reviews: 985, note: "Lao sampler 很适合第一次点。", query: "Champa Garden Oakland", lat: 37.7962, lng: -122.2487 },
      { name: "Spicy Joi", city: "Concord", rating: 4.4, reviews: 228, note: "Lao street food，更适合专程试新。", query: "Spicy Joi Banh Mi Lao Street Food Concord", lat: 37.973, lng: -122.0444 },
    ],
  },
  {
    slug: "cambodia",
    country: "Cambodia",
    region: "Southeast Asia",
    accent: "#83a7c9",
    image: "./assets/real/cambodia.jpg",
    fallbackImage: "./assets/cambodia.png",
    origin: { label: "Cambodia", lat: 12.5657, lng: 104.991 },
    dish: {
      name: "Kuy teav / kathiew",
      description: "Cambodian 米粉汤，常见于早餐，也适合作为清爽主食。",
      taste: "汤底清甜，有猪骨或海鲜鲜味，蒜油、青柠和香草让味道更亮。",
      ingredients: "米粉、猪骨汤、猪肉或虾、豆芽、葱、cilantro、炸蒜、青柠。",
    },
    why: "湾区 Cambodian 选择相对少，不建议硬凑；Angkor Borei 更稳定，新店可作为探索。",
    restaurants: [
      { name: "Angkor Borei", city: "San Francisco", rating: 4.4, reviews: 164, note: "SF Mission 老牌 Cambodian。", query: "Angkor Borei Restaurant San Francisco", lat: 37.7417, lng: -122.4228 },
      { name: "InNenasKitchen", city: "Oakland", rating: 5.0, reviews: 4, note: "新店，评论数太少，先按潜力股看。", query: "InNenasKitchen Oakland Cambodian", lat: 37.7749, lng: -122.2249 },
    ],
  },
  {
    slug: "georgia",
    country: "Georgia",
    region: "Europe",
    accent: "#9c3d2e",
    image: "./assets/real/georgia.jpg",
    fallbackImage: "./assets/georgia.png",
    origin: { label: "Georgia", lat: 42.3154, lng: 43.3569 },
    dish: {
      name: "Khachapuri",
      description: "奶酪面包，Adjarian 版本像船形面包，中间有 cheese、蛋黄和黄油。",
      taste: "奶香、咸香、黄油感强，面包边有嚼劲，适合趁热撕开蘸 cheese。",
      ingredients: "面团、sulguni 或 imeruli cheese、鸡蛋、黄油；常搭配 khinkali dumplings。",
    },
    why: "Bevri 是最稳的 Georgian 选择；Tamari 适合 Peninsula 南段补位。",
    restaurants: [
      { name: "Bevri", city: "Palo Alto", rating: 4.5, reviews: 1923, note: "khachapuri、khinkali 和 Georgian wine 都齐。", query: "Bevri Palo Alto", lat: 37.4471, lng: -122.1621 },
      { name: "Tamari", city: "San Carlos", rating: 4.3, reviews: 368, note: "San Carlos 的 Georgian 备选。", query: "Tamari Authentic Georgian Cuisine San Carlos", lat: 37.5044, lng: -122.2614 },
    ],
  },
  {
    slug: "portugal",
    country: "Portugal",
    region: "Europe",
    accent: "#4f8f9f",
    image: "./assets/real/portugal.jpg",
    fallbackImage: "./assets/portugal.png",
    origin: { label: "Portugal", lat: 39.3999, lng: -8.2245 },
    dish: {
      name: "Bacalhau à Brás",
      description: "盐渍鳕鱼、土豆丝和蛋炒成的 Portuguese 家常菜。",
      taste: "咸鲜、蛋香、土豆酥软，橄榄和 parsley 提供清香收尾。",
      ingredients: "salt cod、土豆丝、鸡蛋、洋葱、橄榄、parsley、橄榄油。",
    },
    why: "Adega 更正式，Petiscos 是同团队 casual 小盘；两家都在 San Jose。",
    restaurants: [
      { name: "Adega", city: "San Jose", rating: 4.4, reviews: 602, note: "Portuguese fine dining，预算较高。", query: "Adega Portuguese Restaurant San Jose", lat: 37.3502, lng: -121.8561 },
      { name: "Petiscos", city: "San Jose", rating: 4.2, reviews: 714, note: "小盘 casual，评分略低但辨识度高。", query: "Petiscos San Jose Portuguese", lat: 37.331, lng: -121.886 },
    ],
  },
  {
    slug: "morocco",
    country: "Morocco",
    region: "MENA / Anatolia",
    accent: "#447a5d",
    image: "./assets/real/morocco.jpg",
    fallbackImage: "./assets/morocco.png",
    origin: { label: "Morocco", lat: 31.7917, lng: -7.0926 },
    dish: {
      name: "Tagine",
      description: "用锥形陶锅慢炖的 Moroccan 菜，可以是鸡、羊或蔬菜版本。",
      taste: "甜咸交织，香料温暖但不一定很辣，preserved lemon 和橄榄让味道立体。",
      ingredients: "鸡肉或羊肉、橄榄、preserved lemon、姜、孜然、肉桂、藏红花、干果。",
    },
    why: "Mourad 和 Aziza 都是高分现代 Moroccan，适合正式 dinner。",
    restaurants: [
      { name: "Mourad", city: "San Francisco", rating: 4.6, reviews: 1601, note: "高端 Moroccan，适合 occasion。", query: "Mourad San Francisco Moroccan", lat: 37.7869, lng: -122.3998 },
      { name: "Aziza", city: "San Francisco", rating: 4.6, reviews: 905, note: "Richmond District，高评分且风格清晰。", query: "Aziza San Francisco Moroccan", lat: 37.7804, lng: -122.482 },
    ],
  },
  {
    slug: "iran-persia",
    country: "Iran / Persia",
    region: "MENA / Anatolia",
    accent: "#a14d5e",
    image: "./assets/real/iran-persia.jpg",
    fallbackImage: "./assets/iran-persia.png",
    origin: { label: "Iran", lat: 32.4279, lng: 53.688 },
    dish: {
      name: "Fesenjan",
      description: "石榴核桃炖鸡或鸭，是 Persian 菜里酸甜厚重的一类。",
      taste: "酸甜、坚果香、酱汁浓，搭配 saffron rice 会更平衡。",
      ingredients: "石榴 molasses、核桃、鸡肉或鸭肉、洋葱、香料、basmati rice。",
    },
    why: "Komaaj 做 Northern Iranian 更少见；Lavash 是更传统的 Persian 入口。",
    restaurants: [
      { name: "Komaaj", city: "San Francisco", rating: 4.6, reviews: 449, note: "Northern Iranian，菜单比常见 kebab 店更特别。", query: "Komaaj San Francisco", lat: 37.7441, lng: -122.4213 },
      { name: "Lavash", city: "San Francisco", rating: 4.3, reviews: 1187, note: "Irving St 传统 Persian。", query: "Lavash Persian Restaurant San Francisco", lat: 37.764, lng: -122.4624 },
    ],
  },
  {
    slug: "el-salvador",
    country: "El Salvador",
    region: "Latin America",
    accent: "#8bb56f",
    image: "./assets/real/el-salvador.jpg",
    fallbackImage: "./assets/el-salvador.png",
    origin: { label: "El Salvador", lat: 13.7942, lng: -88.8965 },
    dish: {
      name: "Pupusas",
      description: "厚玉米饼夹馅，是 Salvadoran 菜最适合入门的主食。",
      taste: "玉米香、cheese 拉丝、豆泥或 chicharrón 咸香，curtido 带酸脆解腻。",
      ingredients: "masa、quesillo、refried beans、chicharrón、curtido cabbage、salsa roja。",
    },
    why: "Popoca 是主推；Balompie 是老牌备选，但评分不算特别高。",
    restaurants: [
      { name: "Popoca", city: "Oakland", rating: 4.5, reviews: 239, note: "现代 Salvadoran，2026 Michelin Guide additions。", query: "Popoca Oakland Salvadoran", lat: 37.801, lng: -122.2744 },
      { name: "Balompie Cafe", city: "San Francisco", rating: 4.1, reviews: 783, note: "经典备选，评分低于主推线。", query: "Balompie Cafe 3349 18th St San Francisco", lat: 37.7616, lng: -122.4195 },
    ],
  },
  {
    slug: "turkey",
    country: "Turkey",
    region: "MENA / Anatolia",
    accent: "#385f74",
    image: "./assets/real/turkey.jpg",
    fallbackImage: "./assets/turkey.png",
    origin: { label: "Turkey", lat: 38.9637, lng: 35.2433 },
    dish: {
      name: "Adana kebab",
      description: "手剁肉末烤串，常配 flatbread、sumac onion 和 grilled pepper。",
      taste: "炭火烟香、羊肉脂香、辣椒和 sumac 的酸香很明显，适合配 meze。",
      ingredients: "羊肉或牛羊混合、Urfa 或 Aleppo pepper、盐、flatbread、洋葱、parsley、烤番茄。",
    },
    why: "Meyhouse 和 Kitchen Istanbul 都是高分选择；后者也进了 2026 Michelin Guide additions。",
    restaurants: [
      { name: "Meyhouse", city: "Palo Alto", rating: 4.6, reviews: 519, note: "Turkish meze 和 grill，适合 dinner。", query: "Meyhouse Palo Alto Turkish", lat: 37.443, lng: -122.1618 },
      { name: "Kitchen Istanbul", city: "San Francisco", rating: 4.5, reviews: 459, note: "Clement St 高口碑 Turkish。", query: "Kitchen Istanbul San Francisco", lat: 37.783, lng: -122.4627 },
    ],
  },
];

const regionLabels = {
  all: "全部地区",
  "Southeast Asia": "Southeast Asia",
  "South / Central Asia": "South / Central Asia",
  Africa: "Africa",
  "MENA / Anatolia": "MENA / Anatolia",
  Europe: "Europe",
  "Latin America": "Latin America",
  Pacific: "Pacific",
};

const state = {
  query: "",
  region: "all",
  country: "all",
  view: "list",
  minRating: 4.0,
  highOnly: false,
  favoritesOnly: false,
  sort: "priority",
};

const refs = {
  search: document.querySelector("#searchInput"),
  sort: document.querySelector("#sortSelect"),
  range: document.querySelector("#ratingRange"),
  ratingValue: document.querySelector("#ratingValue"),
  highOnly: document.querySelector("#highOnly"),
  favoritesOnly: document.querySelector("#favoritesOnly"),
  reset: document.querySelector("#resetBtn"),
  viewTabs: document.querySelectorAll("[data-view]"),
  panels: document.querySelectorAll("[data-panel]"),
  regionChips: document.querySelector("#regionChips"),
  countryChips: document.querySelector("#countryChips"),
  cards: document.querySelector("#cards"),
  originMap: document.querySelector("#originMap"),
  originList: document.querySelector("#originList"),
  originCount: document.querySelector("#originCount"),
  originDetail: document.querySelector("#originDetail"),
  restaurantMap: document.querySelector("#restaurantMap"),
  restaurantList: document.querySelector("#restaurantList"),
  restaurantCount: document.querySelector("#restaurantCount"),
  restaurantDetail: document.querySelector("#restaurantDetail"),
  gallery: document.querySelector("#galleryGrid"),
  resultTitle: document.querySelector("#resultTitle"),
  resultCount: document.querySelector("#resultCount"),
};

const savedKey = "bay-area-global-eats:favorites";
const mapState = {
  origin: null,
  originLayer: null,
  restaurants: null,
  restaurantLayer: null,
};

let favorites = loadFavorites();

function loadFavorites() {
  try {
    return new Set(JSON.parse(localStorage.getItem(savedKey) || "[]"));
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  localStorage.setItem(savedKey, JSON.stringify([...favorites]));
}

function mapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function fallbackAttr(cuisine) {
  return cuisine.fallbackImage ? ` onerror="this.onerror=null;this.src='${cuisine.fallbackImage}'"` : "";
}

function formatReviews(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function maxRating(cuisine) {
  return Math.max(...cuisine.restaurants.map((restaurant) => restaurant.rating));
}

function totalReviews(cuisine) {
  return cuisine.restaurants.reduce((sum, restaurant) => sum + restaurant.reviews, 0);
}

function searchableText(cuisine) {
  return [
    cuisine.country,
    cuisine.region,
    cuisine.dish.name,
    cuisine.dish.description,
    cuisine.dish.taste,
    cuisine.dish.ingredients,
    cuisine.why,
    ...cuisine.restaurants.flatMap((restaurant) => [restaurant.name, restaurant.city, restaurant.note]),
  ]
    .join(" ")
    .toLowerCase();
}

function matches(cuisine) {
  const query = state.query.trim().toLowerCase();
  if (query && !searchableText(cuisine).includes(query)) return false;
  if (state.region !== "all" && cuisine.region !== state.region) return false;
  if (state.country !== "all" && cuisine.slug !== state.country) return false;
  if (state.highOnly && maxRating(cuisine) < 4.5) return false;
  if (maxRating(cuisine) < state.minRating) return false;
  if (state.favoritesOnly && !favorites.has(cuisine.slug)) return false;
  return true;
}

function sortCuisines(items) {
  const sorted = [...items];
  if (state.sort === "rating") {
    sorted.sort((a, b) => maxRating(b) - maxRating(a) || totalReviews(b) - totalReviews(a));
  } else if (state.sort === "reviews") {
    sorted.sort((a, b) => totalReviews(b) - totalReviews(a));
  } else if (state.sort === "country") {
    sorted.sort((a, b) => a.country.localeCompare(b.country));
  } else {
    sorted.sort((a, b) => {
      const scoreA = maxRating(a) * 100 + Math.log10(totalReviews(a) + 1) * 8 + a.restaurants.length;
      const scoreB = maxRating(b) * 100 + Math.log10(totalReviews(b) + 1) * 8 + b.restaurants.length;
      return scoreB - scoreA;
    });
  }
  return sorted;
}

function filteredCuisines() {
  return sortCuisines(cuisines.filter(matches));
}

function restaurantItems(items) {
  return items.flatMap((cuisine) =>
    cuisine.restaurants.map((restaurant) => ({
      ...restaurant,
      cuisine: cuisine.country,
      dish: cuisine.dish.name,
      accent: cuisine.accent,
      slug: cuisine.slug,
    })),
  );
}

function cuisineBySlug(slug) {
  return cuisines.find((cuisine) => cuisine.slug === slug);
}

function selectedCuisine() {
  return state.country === "all" ? null : cuisineBySlug(state.country);
}

function tooltipMarkup(cuisine, restaurant) {
  const best = maxRating(cuisine).toFixed(1);
  const restaurantLine = restaurant
    ? `<p>${restaurant.name} · ${restaurant.city} · ${restaurant.rating.toFixed(1)}</p>`
    : `<p>${cuisine.restaurants.length} 家候选 · 最高 ${best}</p>`;
  return `
    <div class="map-tooltip-content">
      <strong>${cuisine.country}</strong>
      <span>${cuisine.dish.name}</span>
      ${restaurantLine}
      <small>${cuisine.dish.taste}</small>
    </div>
  `;
}

function hasLeaflet() {
  return typeof L !== "undefined";
}

function tileLayer() {
  return L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  });
}

function mapIcon(color, selected = false) {
  return L.divIcon({
    className: `custom-map-marker ${selected ? "is-selected" : ""}`,
    html: `<span class="leaflet-marker-dot" style="--pin:${color}"></span>`,
    iconSize: selected ? [30, 30] : [24, 24],
    iconAnchor: selected ? [15, 30] : [12, 24],
    popupAnchor: [0, -24],
  });
}

function renderMapUnavailable(container) {
  container.innerHTML = `
    <div class="map-unavailable">
      <p>真实地图暂时无法加载。请检查网络后刷新页面。</p>
    </div>
  `;
}

function resetMapFocus(view) {
  state.query = "";
  state.region = "all";
  state.country = "all";
  state.view = view;
  render();
}

function ensureOriginMap() {
  if (!hasLeaflet()) {
    renderMapUnavailable(refs.originMap);
    return null;
  }
  if (!mapState.origin) {
    mapState.origin = L.map(refs.originMap, {
      scrollWheelZoom: false,
      worldCopyJump: true,
    }).setView([18, 20], 2);
    tileLayer().addTo(mapState.origin);
    mapState.originLayer = L.layerGroup().addTo(mapState.origin);
    mapState.origin.on("click", () => resetMapFocus("origin"));
  }
  return mapState.origin;
}

function ensureRestaurantMap() {
  if (!hasLeaflet()) {
    renderMapUnavailable(refs.restaurantMap);
    return null;
  }
  if (!mapState.restaurants) {
    mapState.restaurants = L.map(refs.restaurantMap, {
      scrollWheelZoom: false,
    }).setView([37.68, -122.2], 10);
    tileLayer().addTo(mapState.restaurants);
    mapState.restaurantLayer = L.layerGroup().addTo(mapState.restaurants);
    mapState.restaurants.on("click", () => resetMapFocus("restaurants"));
  }
  return mapState.restaurants;
}

function fitMap(map, points, options) {
  if (!map || state.view !== options.view || points.length === 0) return;
  setTimeout(() => {
    map.invalidateSize();
    if (points.length === 1) {
      map.setView(points[0], options.singleZoom, { animate: false });
      return;
    }
    map.fitBounds(L.latLngBounds(points), {
      animate: false,
      maxZoom: options.maxZoom,
      padding: [28, 28],
    });
  }, 0);
}

function icon(name) {
  const paths = {
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2 7.5 14 3 9.6l6.2-.9L12 3Z" />',
    map: '<path d="M9 18 3 21V6l6-3 6 3 6-3v15l-6 3-6-3Z" /><path d="M9 3v15" /><path d="M15 6v15" />',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${paths[name]}</svg>`;
}

function renderChips() {
  const regions = ["all", ...new Set(cuisines.map((cuisine) => cuisine.region))];
  refs.regionChips.innerHTML = regions
    .map(
      (region) => `
        <button class="chip ${state.region === region ? "is-active" : ""}" type="button" data-region="${region}">
          ${regionLabels[region] || region}
        </button>
      `,
    )
    .join("");

  refs.countryChips.innerHTML = [
    `<button class="chip ${state.country === "all" ? "is-active" : ""}" type="button" data-country="all">全部国家/地区</button>`,
    ...cuisines.map(
      (cuisine) => `
        <button class="chip ${state.country === cuisine.slug ? "is-active" : ""}" type="button" data-country="${cuisine.slug}">
          ${cuisine.country}
        </button>
      `,
    ),
  ].join("");
}

function restaurantMarkup(restaurant, accent) {
  const width = Math.max(0, Math.min(100, ((restaurant.rating - 3.8) / 1.2) * 100));
  return `
    <article class="restaurant">
      <div class="restaurant-main">
        <div>
          <strong>${restaurant.name}</strong>
          <small>${restaurant.city} · ${restaurant.note}</small>
        </div>
        <span class="rating-pill">${restaurant.rating.toFixed(1)} · ${formatReviews(restaurant.reviews)}</span>
      </div>
      <div class="rating-bar" aria-hidden="true" style="--rating-width:${width}%; --card-accent:${accent}">
        <span></span>
      </div>
      <a class="map-link" href="${mapsUrl(restaurant.query)}" target="_blank" rel="noopener">
        ${icon("map")} Google Maps
      </a>
    </article>
  `;
}

function cardMarkup(cuisine) {
  const saved = favorites.has(cuisine.slug);
  const restaurants = cuisine.restaurants.map((restaurant) => restaurantMarkup(restaurant, cuisine.accent)).join("");
  return `
    <article class="cuisine-card" style="--card-accent:${cuisine.accent}" data-slug="${cuisine.slug}">
      <div class="image-wrap">
        <img src="${cuisine.image}" alt="${cuisine.dish.name} 真实菜品参考图" loading="lazy"${fallbackAttr(cuisine)} />
        <span class="country-badge">${cuisine.country}</span>
      </div>
      <div class="card-body">
        <div class="card-head">
          <div>
            <h3>${cuisine.dish.name}</h3>
            <p class="meta-line">${cuisine.region} · 最高评分 ${maxRating(cuisine).toFixed(1)}</p>
          </div>
          <button class="favorite-button ${saved ? "is-saved" : ""}" type="button" data-favorite="${cuisine.slug}" aria-pressed="${saved}" aria-label="${saved ? "取消收藏" : "收藏"} ${cuisine.country}">
            ${icon("star")}
          </button>
        </div>

        <div class="dish-panel">
          <h4>特色菜</h4>
          <p>${cuisine.dish.description}</p>
          <p><strong>口味：</strong>${cuisine.dish.taste}</p>
          <p><strong>主料：</strong>${cuisine.dish.ingredients}</p>
        </div>

        <div class="tag-line">
          <span class="tag">${cuisine.restaurants.length} 家候选</span>
          <span class="tag">评论 ${formatReviews(totalReviews(cuisine))}</span>
          <span class="tag">${cuisine.restaurants.some((restaurant) => restaurant.rating >= 4.5) ? "有 4.5+ 店" : "经典备选"}</span>
        </div>

        <p class="note">${cuisine.why}</p>

        <div class="restaurant-list">
          <h4>餐厅</h4>
          ${restaurants}
        </div>
      </div>
    </article>
  `;
}

function renderCards(filtered) {
  refs.cards.innerHTML = filtered.length
    ? filtered.map(cardMarkup).join("")
    : `<div class="empty-state"><p>没有匹配结果。可以降低最低评分或清空搜索词。</p></div>`;

  refs.resultTitle.textContent =
    state.country !== "all"
      ? cuisines.find((cuisine) => cuisine.slug === state.country)?.country || "当前结果"
      : state.region !== "all"
        ? regionLabels[state.region] || state.region
        : "全部菜系";
  refs.resultCount.textContent = `${filtered.length} 个菜系 · ${filtered.reduce((sum, cuisine) => sum + cuisine.restaurants.length, 0)} 家餐厅`;
}

function renderMapDetails() {
  const cuisine = selectedCuisine();
  const markup = cuisine ? cardMarkup(cuisine) : "";
  refs.originDetail.innerHTML = markup;
  refs.restaurantDetail.innerHTML = markup;
}

function renderViewTabs() {
  refs.viewTabs.forEach((button) => {
    const active = button.dataset.view === state.view;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  refs.panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === state.view);
  });
}

function renderOriginMap(filtered) {
  refs.originCount.textContent = `${filtered.length} 个来源点`;
  refs.originList.innerHTML = filtered.length
    ? filtered
        .map(
          (cuisine) => `
            <button class="map-list-item ${state.country === cuisine.slug ? "is-selected" : ""}" type="button" data-origin="${cuisine.slug}" style="--item-accent:${cuisine.accent}">
              <strong>${cuisine.country}</strong>
              <span>${cuisine.origin.label} · ${cuisine.dish.name}</span>
              <small>${cuisine.restaurants.length} 家湾区候选 · 最高 ${maxRating(cuisine).toFixed(1)}</small>
            </button>
          `,
        )
        .join("")
    : `<div class="empty-state compact"><p>没有来源点。</p></div>`;

  const map = state.view === "origin" || mapState.origin ? ensureOriginMap() : null;
  if (!map || !mapState.originLayer) return;

  mapState.originLayer.clearLayers();
  const points = [];
  filtered.forEach((cuisine) => {
    const point = [cuisine.origin.lat, cuisine.origin.lng];
    points.push(point);
    const marker = L.marker(point, {
      alt: cuisine.country,
      icon: mapIcon(cuisine.accent, state.country === cuisine.slug),
      title: cuisine.country,
    })
      .bindTooltip(tooltipMarkup(cuisine), {
        className: "rich-map-tooltip",
        direction: "top",
        offset: [0, -18],
      })
      .addTo(mapState.originLayer);
    marker.on("click", (event) => {
      if (event.originalEvent) L.DomEvent.stop(event.originalEvent);
      selectCuisine(cuisine.slug, "origin");
    });
  });

  fitMap(map, points, { view: "origin", singleZoom: 5, maxZoom: 4 });
}

function renderRestaurantMap(filtered) {
  const restaurants = restaurantItems(filtered);
  refs.restaurantCount.textContent = `${restaurants.length} 家餐厅`;
  refs.restaurantList.innerHTML = restaurants.length
    ? restaurants
        .map(
          (restaurant) => `
            <button class="map-list-item ${state.country === restaurant.slug ? "is-selected" : ""}" type="button" data-restaurant-slug="${restaurant.slug}" style="--item-accent:${restaurant.accent}">
              <strong>${restaurant.name}</strong>
              <span>${restaurant.city} · ${restaurant.cuisine}</span>
              <small>${restaurant.rating.toFixed(1)} · ${formatReviews(restaurant.reviews)} reviews · ${restaurant.dish}</small>
            </button>
          `,
        )
        .join("")
    : `<div class="empty-state compact"><p>没有餐厅点位。</p></div>`;

  const map = state.view === "restaurants" || mapState.restaurants ? ensureRestaurantMap() : null;
  if (!map || !mapState.restaurantLayer) return;

  mapState.restaurantLayer.clearLayers();
  const points = [];
  restaurants.forEach((restaurant) => {
    const cuisine = cuisineBySlug(restaurant.slug);
    if (!cuisine) return;
    const point = [restaurant.lat, restaurant.lng];
    points.push(point);
    const marker = L.marker(point, {
      alt: restaurant.name,
      icon: mapIcon(restaurant.accent, state.country === restaurant.slug),
      title: restaurant.name,
    })
      .bindTooltip(tooltipMarkup(cuisine, restaurant), {
        className: "rich-map-tooltip",
        direction: "top",
        offset: [0, -18],
      })
      .addTo(mapState.restaurantLayer);
    marker.on("click", (event) => {
      if (event.originalEvent) L.DomEvent.stop(event.originalEvent);
      selectCuisine(restaurant.slug, "restaurants");
    });
  });

  fitMap(map, points, { view: "restaurants", singleZoom: 13, maxZoom: 12 });
}

function renderGallery() {
  refs.gallery.innerHTML = cuisines
    .map(
      (cuisine) => `
        <button class="gallery-tile" type="button" data-gallery="${cuisine.slug}" aria-label="查看 ${cuisine.country}">
          <img src="${cuisine.image}" alt="${cuisine.dish.name} 真实菜品参考图" loading="lazy"${fallbackAttr(cuisine)} />
          <span>${cuisine.country}<br />${cuisine.dish.name}</span>
        </button>
      `,
    )
    .join("");
}

function render() {
  const filtered = filteredCuisines();
  refs.ratingValue.textContent = state.minRating.toFixed(1);
  refs.search.value = state.query;
  refs.sort.value = state.sort;
  refs.range.value = state.minRating;
  refs.highOnly.checked = state.highOnly;
  refs.favoritesOnly.checked = state.favoritesOnly;
  renderViewTabs();
  renderChips();
  renderCards(filtered);
  renderOriginMap(filtered);
  renderRestaurantMap(filtered);
  renderMapDetails();
}

function resetFilters() {
  state.query = "";
  state.region = "all";
  state.country = "all";
  state.minRating = 4.0;
  state.highOnly = false;
  state.favoritesOnly = false;
  state.sort = "priority";
  render();
}

refs.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

refs.sort.addEventListener("change", (event) => {
  state.sort = event.target.value;
  render();
});

refs.range.addEventListener("input", (event) => {
  state.minRating = Number(event.target.value);
  refs.ratingValue.textContent = state.minRating.toFixed(1);
  render();
});

refs.highOnly.addEventListener("change", (event) => {
  state.highOnly = event.target.checked;
  render();
});

refs.favoritesOnly.addEventListener("change", (event) => {
  state.favoritesOnly = event.target.checked;
  render();
});

refs.reset.addEventListener("click", resetFilters);

refs.viewTabs.forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    render();
  });
});

refs.regionChips.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-region]");
  if (!chip) return;
  state.region = chip.dataset.region;
  state.country = "all";
  render();
});

refs.countryChips.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-country]");
  if (!chip) return;
  state.country = chip.dataset.country;
  if (state.country !== "all") {
    const cuisine = cuisines.find((item) => item.slug === state.country);
    state.region = cuisine?.region || "all";
  }
  render();
});

function handleFavoriteClick(event) {
  const button = event.target.closest("[data-favorite]");
  if (!button) return;
  const slug = button.dataset.favorite;
  if (favorites.has(slug)) {
    favorites.delete(slug);
  } else {
    favorites.add(slug);
  }
  saveFavorites();
  render();
}

refs.cards.addEventListener("click", handleFavoriteClick);
refs.originDetail.addEventListener("click", handleFavoriteClick);
refs.restaurantDetail.addEventListener("click", handleFavoriteClick);

function selectCuisine(slug, view = state.view) {
  const cuisine = cuisines.find((item) => item.slug === slug);
  if (!cuisine) return;
  state.country = cuisine.slug;
  state.region = cuisine.region;
  state.query = "";
  state.view = view;
  render();
}

refs.originList.addEventListener("click", (event) => {
  const item = event.target.closest("[data-origin]");
  if (!item) return;
  selectCuisine(item.dataset.origin, "origin");
});

refs.restaurantList.addEventListener("click", (event) => {
  const item = event.target.closest("[data-restaurant-slug]");
  if (!item) return;
  selectCuisine(item.dataset.restaurantSlug, "restaurants");
});

refs.gallery.addEventListener("click", (event) => {
  const tile = event.target.closest("[data-gallery]");
  if (!tile) return;
  selectCuisine(tile.dataset.gallery, "list");
  document.querySelector("#guide").scrollIntoView({ behavior: "smooth", block: "start" });
});

renderGallery();
render();
