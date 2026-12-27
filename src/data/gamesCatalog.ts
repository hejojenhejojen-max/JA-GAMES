export interface SeedGame {
  id: string;
  name: string;
  categories: string[];
  desc: string;
  image: string | null;
  price: number;
  available: boolean;
  order: number;
}

export const STORE_DEFAULTS = {
  brandName: "JA Games",
  whatsapp: "5563992679286",
  whatsappDisplay: "(63) 99267-9286",
  gamePrice: 29.99,
  gamePriceLabel: "R$ 29,99",
  adminEmail: "hejojenhejojen@gmail.com",
  categoryOrder: [
    "AÇÃO",
    "FPS / Tiro",
    "RPG",
    "CORRIDA",
    "SIMULAÇÃO",
    "TERROR / HORROR",
    "SOBREVIVÊNCIA",
    "ESTRATÉGIA",
    "ESPORTES",
    "LUTA",
    "MUNDO ABERTO",
    "MULTIPLAYER / ONLINE",
    "INDIE",
    "FANTASIA",
    "FICÇÃO CIENTÍFICA"
  ] as const,
};

export const INITIAL_GAMES_CATALOG: SeedGame[] = [
  {
    "id": "alan-wake-2",
    "name": "Alan Wake 2",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/alan-wake-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 0
  },
  {
    "id": "alice-madness-returns",
    "name": "Alice: Madness Returns",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/alice-madness-returns.jpg",
    "price": 29.99,
    "available": true,
    "order": 1
  },
  {
    "id": "assassin-s-creed",
    "name": "Assassin's Creed",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed.jpg",
    "price": 29.99,
    "available": true,
    "order": 2
  },
  {
    "id": "assassin-s-creed-ii",
    "name": "Assassin's Creed II",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 3
  },
  {
    "id": "assassin-s-creed-brotherhood",
    "name": "Assassin's Creed Brotherhood",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-brotherhood.jpg",
    "price": 29.99,
    "available": true,
    "order": 4
  },
  {
    "id": "assassin-s-creed-revelations",
    "name": "Assassin's Creed Revelations",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-revelations.jpg",
    "price": 29.99,
    "available": true,
    "order": 5
  },
  {
    "id": "assassin-s-creed-iii",
    "name": "Assassin's Creed III",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 6
  },
  {
    "id": "assassin-s-creed-iv-black-flag",
    "name": "Assassin's Creed IV: Black Flag",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-iv-black-flag.jpg",
    "price": 29.99,
    "available": true,
    "order": 7
  },
  {
    "id": "assassin-s-creed-rogue",
    "name": "Assassin's Creed Rogue",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-rogue.jpg",
    "price": 29.99,
    "available": true,
    "order": 8
  },
  {
    "id": "assassin-s-creed-unity",
    "name": "Assassin's Creed Unity",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-unity.jpg",
    "price": 29.99,
    "available": true,
    "order": 9
  },
  {
    "id": "assassin-s-creed-syndicate",
    "name": "Assassin's Creed Syndicate",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-syndicate.jpg",
    "price": 29.99,
    "available": true,
    "order": 10
  },
  {
    "id": "assassin-s-creed-origins",
    "name": "Assassin's Creed Origins",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-origins.jpg",
    "price": 29.99,
    "available": true,
    "order": 11
  },
  {
    "id": "assassin-s-creed-odyssey",
    "name": "Assassin's Creed Odyssey",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-odyssey.jpg",
    "price": 29.99,
    "available": true,
    "order": 12
  },
  {
    "id": "assassin-s-creed-valhalla",
    "name": "Assassin's Creed Valhalla",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assassins-creed-valhalla.jpg",
    "price": 29.99,
    "available": true,
    "order": 13
  },
  {
    "id": "batman-arkham-asylum",
    "name": "Batman: Arkham Asylum",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/batman-arkham-asylum.jpg",
    "price": 29.99,
    "available": true,
    "order": 14
  },
  {
    "id": "batman-arkham-city",
    "name": "Batman: Arkham City",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/200260/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 15
  },
  {
    "id": "batman-arkham-knight",
    "name": "Batman: Arkham Knight",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/batman-arkham-knight.jpg",
    "price": 29.99,
    "available": true,
    "order": 16
  },
  {
    "id": "bayonetta",
    "name": "Bayonetta",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/bayonetta.jpg",
    "price": 29.99,
    "available": true,
    "order": 17
  },
  {
    "id": "black-myth-wukong",
    "name": "Black Myth: Wukong",
    "categories": [
      "AÇÃO",
      "FANTASIA"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/black-myth-wukong.jpg",
    "price": 29.99,
    "available": true,
    "order": 18
  },
  {
    "id": "control",
    "name": "Control",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/control.jpg",
    "price": 29.99,
    "available": true,
    "order": 19
  },
  {
    "id": "crackdown-3",
    "name": "Crackdown 3",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/crackdown-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 20
  },
  {
    "id": "devil-may-cry-3",
    "name": "Devil May Cry 3",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/devil-may-cry-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 21
  },
  {
    "id": "devil-may-cry-4",
    "name": "Devil May Cry 4",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/devil-may-cry-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 22
  },
  {
    "id": "devil-may-cry-5",
    "name": "Devil May Cry 5",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/devil-may-cry-5.jpg",
    "price": 29.99,
    "available": true,
    "order": 23
  },
  {
    "id": "darksiders",
    "name": "Darksiders",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/darksiders.jpg",
    "price": 29.99,
    "available": true,
    "order": 24
  },
  {
    "id": "darksiders-ii",
    "name": "Darksiders II",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/darksiders-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 25
  },
  {
    "id": "darksiders-iii",
    "name": "Darksiders III",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/darksiders-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 26
  },
  {
    "id": "darksiders-genesis",
    "name": "Darksiders Genesis",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/darksiders-genesis.jpg",
    "price": 29.99,
    "available": true,
    "order": 27
  },
  {
    "id": "deathloop",
    "name": "Deathloop",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/deathloop.jpg",
    "price": 29.99,
    "available": true,
    "order": 28
  },
  {
    "id": "dishonored",
    "name": "Dishonored",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dishonored.jpg",
    "price": 29.99,
    "available": true,
    "order": 29
  },
  {
    "id": "dishonored-2",
    "name": "Dishonored 2",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dishonored-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 30
  },
  {
    "id": "doom",
    "name": "DOOM",
    "categories": [
      "AÇÃO",
      "FPS / Tiro"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/doom.jpg",
    "price": 29.99,
    "available": true,
    "order": 31
  },
  {
    "id": "doom-eternal",
    "name": "DOOM Eternal",
    "categories": [
      "AÇÃO",
      "FPS / Tiro"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/doom-eternal.jpg",
    "price": 29.99,
    "available": true,
    "order": 32
  },
  {
    "id": "ghost-of-tsushima",
    "name": "Ghost of Tsushima",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ghost-of-tsushima.jpg",
    "price": 29.99,
    "available": true,
    "order": 33
  },
  {
    "id": "god-of-war",
    "name": "God of War",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/god-of-war.jpg",
    "price": 29.99,
    "available": true,
    "order": 34
  },
  {
    "id": "god-of-war-ragnarok",
    "name": "God of War Ragnarök",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/god-of-war-ragnarok.jpg",
    "price": 29.99,
    "available": true,
    "order": 35
  },
  {
    "id": "hi-fi-rush",
    "name": "Hi-Fi RUSH",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hi-fi-rush.jpg",
    "price": 29.99,
    "available": true,
    "order": 36
  },
  {
    "id": "horizon-zero-dawn",
    "name": "Horizon Zero Dawn",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/horizon-zero-dawn.jpg",
    "price": 29.99,
    "available": true,
    "order": 37
  },
  {
    "id": "horizon-forbidden-west",
    "name": "Horizon Forbidden West",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/horizon-forbidden-west.jpg",
    "price": 29.99,
    "available": true,
    "order": 38
  },
  {
    "id": "infamous-style-titles",
    "name": "Infamous-style titles",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": null,
    "price": 29.99,
    "available": true,
    "order": 39
  },
  {
    "id": "just-cause-2",
    "name": "Just Cause 2",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/just-cause-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 40
  },
  {
    "id": "just-cause-3",
    "name": "Just Cause 3",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/just-cause-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 41
  },
  {
    "id": "just-cause-4",
    "name": "Just Cause 4",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/just-cause-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 42
  },
  {
    "id": "kingdom-hearts-iii",
    "name": "Kingdom Hearts III",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/kingdom-hearts-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 43
  },
  {
    "id": "lies-of-p",
    "name": "Lies of P",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/lies-of-p.jpg",
    "price": 29.99,
    "available": true,
    "order": 44
  },
  {
    "id": "mafia",
    "name": "Mafia",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/mafia.jpg",
    "price": 29.99,
    "available": true,
    "order": 45
  },
  {
    "id": "mafia-ii",
    "name": "Mafia II",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/mafia-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 46
  },
  {
    "id": "mafia-iii",
    "name": "Mafia III",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/mafia-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 47
  },
  {
    "id": "marvel-s-spider-man-remastered",
    "name": "Marvel's Spider-Man Remastered",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/marvels-spider-man-remastered.jpg",
    "price": 29.99,
    "available": true,
    "order": 48
  },
  {
    "id": "marvel-s-spider-man-miles-morales",
    "name": "Marvel's Spider-Man: Miles Morales",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/marvels-spider-man-miles-morales.jpg",
    "price": 29.99,
    "available": true,
    "order": 49
  },
  {
    "id": "marvel-s-spider-man-2",
    "name": "Marvel's Spider-Man 2",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/marvels-spider-man-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 50
  },
  {
    "id": "max-payne",
    "name": "Max Payne",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/max-payne.jpg",
    "price": 29.99,
    "available": true,
    "order": 51
  },
  {
    "id": "max-payne-2",
    "name": "Max Payne 2",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/max-payne-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 52
  },
  {
    "id": "max-payne-3",
    "name": "Max Payne 3",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/max-payne-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 53
  },
  {
    "id": "middle-earth-shadow-of-mordor",
    "name": "Middle-earth: Shadow of Mordor",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/middle-earth-shadow-of-mordor.jpg",
    "price": 29.99,
    "available": true,
    "order": 54
  },
  {
    "id": "middle-earth-shadow-of-war",
    "name": "Middle-earth: Shadow of War",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/middle-earth-shadow-of-war.jpg",
    "price": 29.99,
    "available": true,
    "order": 55
  },
  {
    "id": "nier-automata",
    "name": "Nier: Automata",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/nier-automata.jpg",
    "price": 29.99,
    "available": true,
    "order": 56
  },
  {
    "id": "nioh",
    "name": "Nioh",
    "categories": [
      "AÇÃO",
      "RPG"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/nioh.jpg",
    "price": 29.99,
    "available": true,
    "order": 57
  },
  {
    "id": "nioh-2",
    "name": "Nioh 2",
    "categories": [
      "AÇÃO",
      "RPG"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/nioh-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 58
  },
  {
    "id": "prototype",
    "name": "Prototype",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/prototype.jpg",
    "price": 29.99,
    "available": true,
    "order": 59
  },
  {
    "id": "prototype-2",
    "name": "Prototype 2",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/prototype-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 60
  },
  {
    "id": "ratchet-clank-rift-apart",
    "name": "Ratchet & Clank: Rift Apart",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ratchet-and-clank-rift-apart.jpg",
    "price": 29.99,
    "available": true,
    "order": 61
  },
  {
    "id": "sekiro-shadows-die-twice",
    "name": "Sekiro: Shadows Die Twice",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/sekiro-shadows-die-twice.jpg",
    "price": 29.99,
    "available": true,
    "order": 62
  },
  {
    "id": "sleeping-dogs",
    "name": "Sleeping Dogs",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/sleeping-dogs.jpg",
    "price": 29.99,
    "available": true,
    "order": 63
  },
  {
    "id": "star-wars-jedi-fallen-order",
    "name": "Star Wars Jedi: Fallen Order",
    "categories": [
      "AÇÃO",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/star-wars-jedi-fallen-order.jpg",
    "price": 29.99,
    "available": true,
    "order": 64
  },
  {
    "id": "star-wars-jedi-survivor",
    "name": "Star Wars Jedi: Survivor",
    "categories": [
      "AÇÃO",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/star-wars-jedi-survivor.jpg",
    "price": 29.99,
    "available": true,
    "order": 65
  },
  {
    "id": "sunset-overdrive",
    "name": "Sunset Overdrive",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/sunset-overdrive.jpg",
    "price": 29.99,
    "available": true,
    "order": 66
  },
  {
    "id": "tomb-raider",
    "name": "Tomb Raider",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/tomb-raider.jpg",
    "price": 29.99,
    "available": true,
    "order": 67
  },
  {
    "id": "rise-of-the-tomb-raider",
    "name": "Rise of the Tomb Raider",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/rise-of-the-tomb-raider.jpg",
    "price": 29.99,
    "available": true,
    "order": 68
  },
  {
    "id": "shadow-of-the-tomb-raider",
    "name": "Shadow of the Tomb Raider",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/shadow-of-the-tomb-raider.jpg",
    "price": 29.99,
    "available": true,
    "order": 69
  },
  {
    "id": "uncharted-legacy-of-thieves-collection",
    "name": "Uncharted: Legacy of Thieves Collection",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/uncharted-legacy-of-thieves-collection.jpg",
    "price": 29.99,
    "available": true,
    "order": 70
  },
  {
    "id": "watch-dogs",
    "name": "Watch Dogs",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/watch-dogs.jpg",
    "price": 29.99,
    "available": true,
    "order": 71
  },
  {
    "id": "watch-dogs-2",
    "name": "Watch Dogs 2",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/watch-dogs-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 72
  },
  {
    "id": "watch-dogs-legion",
    "name": "Watch Dogs: Legion",
    "categories": [
      "AÇÃO",
      "MUNDO ABERTO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/watch-dogs-legion.jpg",
    "price": 29.99,
    "available": true,
    "order": 73
  },
  {
    "id": "yakuza-0",
    "name": "Yakuza 0",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/yakuza-0.jpg",
    "price": 29.99,
    "available": true,
    "order": 74
  },
  {
    "id": "yakuza-kiwami",
    "name": "Yakuza Kiwami",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/yakuza-kiwami.png",
    "price": 29.99,
    "available": true,
    "order": 75
  },
  {
    "id": "yakuza-kiwami-2",
    "name": "Yakuza Kiwami 2",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/yakuza-kiwami-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 76
  },
  {
    "id": "yakuza-3-remastered",
    "name": "Yakuza 3 Remastered",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/yakuza-3-remastered.jpg",
    "price": 29.99,
    "available": true,
    "order": 77
  },
  {
    "id": "yakuza-4-remastered",
    "name": "Yakuza 4 Remastered",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/yakuza-4-remastered.jpg",
    "price": 29.99,
    "available": true,
    "order": 78
  },
  {
    "id": "yakuza-5-remastered",
    "name": "Yakuza 5 Remastered",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/yakuza-5-remastered.jpg",
    "price": 29.99,
    "available": true,
    "order": 79
  },
  {
    "id": "yakuza-6-the-song-of-life",
    "name": "Yakuza 6: The Song of Life",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/yakuza-6-the-song-of-life.jpg",
    "price": 29.99,
    "available": true,
    "order": 80
  },
  {
    "id": "yakuza-like-a-dragon",
    "name": "Yakuza: Like a Dragon",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/yakuza-like-a-dragon.jpg",
    "price": 29.99,
    "available": true,
    "order": 81
  },
  {
    "id": "like-a-dragon-ishin",
    "name": "Like a Dragon: Ishin!",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/like-a-dragon-ishin.jpg",
    "price": 29.99,
    "available": true,
    "order": 82
  },
  {
    "id": "like-a-dragon-infinite-wealth",
    "name": "Like a Dragon: Infinite Wealth",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, combate e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/like-a-dragon-infinite-wealth.jpg",
    "price": 29.99,
    "available": true,
    "order": 83
  },
  {
    "id": "apex-legends",
    "name": "Apex Legends",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/apex-legends.jpg",
    "price": 29.99,
    "available": true,
    "order": 84
  },
  {
    "id": "battlefield-1",
    "name": "Battlefield 1",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/battlefield-1.jpg",
    "price": 29.99,
    "available": true,
    "order": 85
  },
  {
    "id": "battlefield-3",
    "name": "Battlefield 3",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/battlefield-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 86
  },
  {
    "id": "battlefield-4",
    "name": "Battlefield 4",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/battlefield-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 87
  },
  {
    "id": "battlefield-v",
    "name": "Battlefield V",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/battlefield-v.jpg",
    "price": 29.99,
    "available": true,
    "order": 88
  },
  {
    "id": "battlefield-2042",
    "name": "Battlefield 2042",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/battlefield-2042.jpg",
    "price": 29.99,
    "available": true,
    "order": 89
  },
  {
    "id": "borderlands",
    "name": "Borderlands",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/borderlands.jpg",
    "price": 29.99,
    "available": true,
    "order": 90
  },
  {
    "id": "borderlands-2",
    "name": "Borderlands 2",
    "categories": [
      "FPS / Tiro",
      "RPG"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/borderlands-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 91
  },
  {
    "id": "borderlands-3",
    "name": "Borderlands 3",
    "categories": [
      "FPS / Tiro",
      "RPG"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/borderlands-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 92
  },
  {
    "id": "borderlands-4",
    "name": "Borderlands 4",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/borderlands-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 93
  },
  {
    "id": "call-of-duty-black-ops",
    "name": "Call of Duty: Black Ops",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-black-ops.jpg",
    "price": 29.99,
    "available": true,
    "order": 94
  },
  {
    "id": "call-of-duty-black-ops-ii",
    "name": "Call of Duty: Black Ops II",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-black-ops-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 95
  },
  {
    "id": "call-of-duty-black-ops-iii",
    "name": "Call of Duty: Black Ops III",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-black-ops-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 96
  },
  {
    "id": "call-of-duty-black-ops-4",
    "name": "Call of Duty: Black Ops 4",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": null,
    "price": 29.99,
    "available": true,
    "order": 97
  },
  {
    "id": "call-of-duty-black-ops-cold-war",
    "name": "Call of Duty: Black Ops Cold War",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-black-ops-cold-war.jpg",
    "price": 29.99,
    "available": true,
    "order": 98
  },
  {
    "id": "call-of-duty-black-ops-6",
    "name": "Call of Duty: Black Ops 6",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-black-ops-6.jpg",
    "price": 29.99,
    "available": true,
    "order": 99
  },
  {
    "id": "call-of-duty-black-ops-7",
    "name": "Call of Duty: Black Ops 7",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-black-ops-7.jpg",
    "price": 29.99,
    "available": true,
    "order": 100
  },
  {
    "id": "call-of-duty-modern-warfare",
    "name": "Call of Duty: Modern Warfare",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-modern-warfare.jpg",
    "price": 29.99,
    "available": true,
    "order": 101
  },
  {
    "id": "call-of-duty-modern-warfare-2",
    "name": "Call of Duty: Modern Warfare 2",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-modern-warfare-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 102
  },
  {
    "id": "call-of-duty-modern-warfare-3",
    "name": "Call of Duty: Modern Warfare 3",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/42680/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 103
  },
  {
    "id": "call-of-duty-modern-warfare-ii",
    "name": "Call of Duty: Modern Warfare II",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-modern-warfare-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 104
  },
  {
    "id": "call-of-duty-modern-warfare-iii",
    "name": "Call of Duty: Modern Warfare III",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-modern-warfare-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 105
  },
  {
    "id": "call-of-duty-vanguard",
    "name": "Call of Duty: Vanguard",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-vanguard.png",
    "price": 29.99,
    "available": true,
    "order": 106
  },
  {
    "id": "call-of-duty-wwii",
    "name": "Call of Duty: WWII",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/call-of-duty-wwii.jpg",
    "price": 29.99,
    "available": true,
    "order": 107
  },
  {
    "id": "counter-strike",
    "name": "Counter-Strike",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/counter-strike.jpg",
    "price": 29.99,
    "available": true,
    "order": 108
  },
  {
    "id": "counter-strike-source",
    "name": "Counter-Strike: Source",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/counter-strike-source.jpg",
    "price": 29.99,
    "available": true,
    "order": 109
  },
  {
    "id": "counter-strike-2",
    "name": "Counter-Strike 2",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/counter-strike-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 110
  },
  {
    "id": "destiny-2",
    "name": "Destiny 2",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/destiny-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 111
  },
  {
    "id": "far-cry",
    "name": "Far Cry",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/far-cry.jpg",
    "price": 29.99,
    "available": true,
    "order": 112
  },
  {
    "id": "far-cry-2",
    "name": "Far Cry 2",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/far-cry-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 113
  },
  {
    "id": "far-cry-3",
    "name": "Far Cry 3",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/far-cry-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 114
  },
  {
    "id": "far-cry-4",
    "name": "Far Cry 4",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/far-cry-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 115
  },
  {
    "id": "far-cry-5",
    "name": "Far Cry 5",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/far-cry-5.jpg",
    "price": 29.99,
    "available": true,
    "order": 116
  },
  {
    "id": "far-cry-6",
    "name": "Far Cry 6",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/far-cry-6.jpg",
    "price": 29.99,
    "available": true,
    "order": 117
  },
  {
    "id": "halo-the-master-chief-collection",
    "name": "Halo: The Master Chief Collection",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/halo-the-master-chief-collection.jpg",
    "price": 29.99,
    "available": true,
    "order": 118
  },
  {
    "id": "halo-infinite",
    "name": "Halo Infinite",
    "categories": [
      "FPS / Tiro",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/halo-infinite.jpg",
    "price": 29.99,
    "available": true,
    "order": 119
  },
  {
    "id": "hunt-showdown-1896",
    "name": "Hunt: Showdown 1896",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hunt-showdown-1896.jpg",
    "price": 29.99,
    "available": true,
    "order": 120
  },
  {
    "id": "insurgency",
    "name": "Insurgency",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/insurgency.jpg",
    "price": 29.99,
    "available": true,
    "order": 121
  },
  {
    "id": "insurgency-sandstorm",
    "name": "Insurgency: Sandstorm",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/insurgency-sandstorm.jpg",
    "price": 29.99,
    "available": true,
    "order": 122
  },
  {
    "id": "left-4-dead",
    "name": "Left 4 Dead",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/left-4-dead.jpg",
    "price": 29.99,
    "available": true,
    "order": 123
  },
  {
    "id": "left-4-dead-2",
    "name": "Left 4 Dead 2",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/left-4-dead-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 124
  },
  {
    "id": "metro-2033-redux",
    "name": "Metro 2033 Redux",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/metro-2033-redux.jpeg",
    "price": 29.99,
    "available": true,
    "order": 125
  },
  {
    "id": "metro-last-light-redux",
    "name": "Metro: Last Light Redux",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/metro-last-light-redux.jpg",
    "price": 29.99,
    "available": true,
    "order": 126
  },
  {
    "id": "metro-exodus",
    "name": "Metro Exodus",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/metro-exodus.png",
    "price": 29.99,
    "available": true,
    "order": 127
  },
  {
    "id": "overwatch",
    "name": "Overwatch",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/overwatch.jpg",
    "price": 29.99,
    "available": true,
    "order": 128
  },
  {
    "id": "overwatch-2",
    "name": "Overwatch 2",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/overwatch-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 129
  },
  {
    "id": "payday-2",
    "name": "Payday 2",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/payday-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 130
  },
  {
    "id": "payday-3",
    "name": "Payday 3",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/payday-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 131
  },
  {
    "id": "pubg-battlegrounds",
    "name": "PUBG: BATTLEGROUNDS",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/pubg-battlegrounds.jpg",
    "price": 29.99,
    "available": true,
    "order": 132
  },
  {
    "id": "quake",
    "name": "Quake",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/quake.jpg",
    "price": 29.99,
    "available": true,
    "order": 133
  },
  {
    "id": "quake-ii",
    "name": "Quake II",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/quake-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 134
  },
  {
    "id": "quake-iii-arena",
    "name": "Quake III Arena",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/2200/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 135
  },
  {
    "id": "rainbow-six-siege",
    "name": "Rainbow Six Siege",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/rainbow-six-siege.jpg",
    "price": 29.99,
    "available": true,
    "order": 136
  },
  {
    "id": "ready-or-not",
    "name": "Ready or Not",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ready-or-not.jpg",
    "price": 29.99,
    "available": true,
    "order": 137
  },
  {
    "id": "titanfall-2",
    "name": "Titanfall 2",
    "categories": [
      "FPS / Tiro",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/titanfall-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 138
  },
  {
    "id": "valorant",
    "name": "Valorant",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/valorant.jpg",
    "price": 29.99,
    "available": true,
    "order": 139
  },
  {
    "id": "warface",
    "name": "Warface",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/warface.jpg",
    "price": 29.99,
    "available": true,
    "order": 140
  },
  {
    "id": "warframe",
    "name": "Warframe",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/warframe.jpg",
    "price": 29.99,
    "available": true,
    "order": 141
  },
  {
    "id": "wolfenstein-the-new-order",
    "name": "Wolfenstein: The New Order",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wolfenstein-the-new-order.jpg",
    "price": 29.99,
    "available": true,
    "order": 142
  },
  {
    "id": "wolfenstein-the-old-blood",
    "name": "Wolfenstein: The Old Blood",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wolfenstein-the-old-blood.jpg",
    "price": 29.99,
    "available": true,
    "order": 143
  },
  {
    "id": "wolfenstein-ii-the-new-colossus",
    "name": "Wolfenstein II: The New Colossus",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wolfenstein-ii-the-new-colossus.jpg",
    "price": 29.99,
    "available": true,
    "order": 144
  },
  {
    "id": "xdefiant",
    "name": "XDefiant",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/xdefiant.jpg",
    "price": 29.99,
    "available": true,
    "order": 145
  },
  {
    "id": "wardogs",
    "name": "WARDOGS",
    "categories": [
      "FPS / Tiro"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wardogs.jpg",
    "price": 29.99,
    "available": true,
    "order": 146
  },
  {
    "id": "marvel-rivals",
    "name": "Marvel Rivals",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tiro em primeira pessoa e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/marvel-rivals.jpg",
    "price": 29.99,
    "available": true,
    "order": 147
  },
  {
    "id": "baldur-s-gate",
    "name": "Baldur's Gate",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/baldurs-gate.jpg",
    "price": 29.99,
    "available": true,
    "order": 148
  },
  {
    "id": "baldur-s-gate-ii",
    "name": "Baldur's Gate II",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/baldurs-gate-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 149
  },
  {
    "id": "baldur-s-gate-3",
    "name": "Baldur's Gate 3",
    "categories": [
      "RPG",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/baldurs-gate-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 150
  },
  {
    "id": "cyberpunk-2077",
    "name": "Cyberpunk 2077",
    "categories": [
      "RPG",
      "MUNDO ABERTO"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/cyberpunk-2077.jpg",
    "price": 29.99,
    "available": true,
    "order": 151
  },
  {
    "id": "dark-souls",
    "name": "Dark Souls",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dark-souls.jpg",
    "price": 29.99,
    "available": true,
    "order": 152
  },
  {
    "id": "dark-souls-ii",
    "name": "Dark Souls II",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dark-souls-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 153
  },
  {
    "id": "dark-souls-iii",
    "name": "Dark Souls III",
    "categories": [
      "RPG",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dark-souls-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 154
  },
  {
    "id": "diablo",
    "name": "Diablo",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/2344520/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 155
  },
  {
    "id": "diablo-ii-resurrected",
    "name": "Diablo II: Resurrected",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/diablo-ii-resurrected.jpg",
    "price": 29.99,
    "available": true,
    "order": 156
  },
  {
    "id": "diablo-iii",
    "name": "Diablo III",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/diablo-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 157
  },
  {
    "id": "diablo-iv",
    "name": "Diablo IV",
    "categories": [
      "RPG",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/diablo-iv.jpg",
    "price": 29.99,
    "available": true,
    "order": 158
  },
  {
    "id": "dragon-age-origins",
    "name": "Dragon Age: Origins",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dragon-age-origins.jpg",
    "price": 29.99,
    "available": true,
    "order": 159
  },
  {
    "id": "dragon-age-ii",
    "name": "Dragon Age II",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dragon-age-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 160
  },
  {
    "id": "dragon-age-inquisition",
    "name": "Dragon Age: Inquisition",
    "categories": [
      "RPG",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dragon-age-inquisition.jpg",
    "price": 29.99,
    "available": true,
    "order": 161
  },
  {
    "id": "dragon-age-the-veilguard",
    "name": "Dragon Age: The Veilguard",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dragon-age-the-veilguard.jpg",
    "price": 29.99,
    "available": true,
    "order": 162
  },
  {
    "id": "elden-ring",
    "name": "Elden Ring",
    "categories": [
      "RPG",
      "MUNDO ABERTO",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/elden-ring.jpg",
    "price": 29.99,
    "available": true,
    "order": 163
  },
  {
    "id": "elden-ring-nightreign",
    "name": "Elden Ring Nightreign",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/elden-ring-nightreign.jpg",
    "price": 29.99,
    "available": true,
    "order": 164
  },
  {
    "id": "fallout-3",
    "name": "Fallout 3",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/fallout-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 165
  },
  {
    "id": "fallout-new-vegas",
    "name": "Fallout: New Vegas",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/fallout-new-vegas.jpg",
    "price": 29.99,
    "available": true,
    "order": 166
  },
  {
    "id": "fallout-4",
    "name": "Fallout 4",
    "categories": [
      "RPG",
      "MUNDO ABERTO"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/fallout-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 167
  },
  {
    "id": "fallout-76",
    "name": "Fallout 76",
    "categories": [
      "RPG",
      "MUNDO ABERTO"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/fallout-76.jpg",
    "price": 29.99,
    "available": true,
    "order": 168
  },
  {
    "id": "final-fantasy-vii",
    "name": "Final Fantasy VII",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/39140/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 169
  },
  {
    "id": "final-fantasy-vii-remake",
    "name": "Final Fantasy VII Remake",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/final-fantasy-vii-remake.jpg",
    "price": 29.99,
    "available": true,
    "order": 170
  },
  {
    "id": "final-fantasy-vii-rebirth",
    "name": "Final Fantasy VII Rebirth",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/final-fantasy-vii-rebirth.jpg",
    "price": 29.99,
    "available": true,
    "order": 171
  },
  {
    "id": "final-fantasy-x-x-2",
    "name": "Final Fantasy X/X-2",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/final-fantasy-x-x-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 172
  },
  {
    "id": "final-fantasy-xv",
    "name": "Final Fantasy XV",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/final-fantasy-xv.jpg",
    "price": 29.99,
    "available": true,
    "order": 173
  },
  {
    "id": "final-fantasy-xvi",
    "name": "Final Fantasy XVI",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/final-fantasy-xvi.jpg",
    "price": 29.99,
    "available": true,
    "order": 174
  },
  {
    "id": "hogwarts-legacy",
    "name": "Hogwarts Legacy",
    "categories": [
      "RPG",
      "MUNDO ABERTO",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hogwarts-legacy.jpg",
    "price": 29.99,
    "available": true,
    "order": 175
  },
  {
    "id": "kingdom-come-deliverance",
    "name": "Kingdom Come: Deliverance",
    "categories": [
      "RPG",
      "MUNDO ABERTO",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/kingdom-come-deliverance.jpg",
    "price": 29.99,
    "available": true,
    "order": 176
  },
  {
    "id": "kingdom-come-deliverance-ii",
    "name": "Kingdom Come: Deliverance II",
    "categories": [
      "RPG",
      "MUNDO ABERTO"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/kingdom-come-deliverance-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 177
  },
  {
    "id": "mass-effect-legendary-edition",
    "name": "Mass Effect Legendary Edition",
    "categories": [
      "RPG",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/mass-effect-legendary-edition.jpg",
    "price": 29.99,
    "available": true,
    "order": 178
  },
  {
    "id": "monster-hunter-world",
    "name": "Monster Hunter: World",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/monster-hunter-world.jpg",
    "price": 29.99,
    "available": true,
    "order": 179
  },
  {
    "id": "monster-hunter-rise",
    "name": "Monster Hunter Rise",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/monster-hunter-rise.jpg",
    "price": 29.99,
    "available": true,
    "order": 180
  },
  {
    "id": "monster-hunter-wilds",
    "name": "Monster Hunter Wilds",
    "categories": [
      "RPG",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/monster-hunter-wilds.jpg",
    "price": 29.99,
    "available": true,
    "order": 181
  },
  {
    "id": "path-of-exile",
    "name": "Path of Exile",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/path-of-exile.jpg",
    "price": 29.99,
    "available": true,
    "order": 182
  },
  {
    "id": "path-of-exile-2",
    "name": "Path of Exile 2",
    "categories": [
      "RPG",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/path-of-exile-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 183
  },
  {
    "id": "persona-3-reload",
    "name": "Persona 3 Reload",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/persona-3-reload.jpg",
    "price": 29.99,
    "available": true,
    "order": 184
  },
  {
    "id": "persona-4-golden",
    "name": "Persona 4 Golden",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/persona-4-golden.jpg",
    "price": 29.99,
    "available": true,
    "order": 185
  },
  {
    "id": "persona-5-royal",
    "name": "Persona 5 Royal",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/persona-5-royal.jpg",
    "price": 29.99,
    "available": true,
    "order": 186
  },
  {
    "id": "starfield",
    "name": "Starfield",
    "categories": [
      "RPG",
      "MUNDO ABERTO",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/starfield.jpg",
    "price": 29.99,
    "available": true,
    "order": 187
  },
  {
    "id": "star-wars-knights-of-the-old-republic",
    "name": "Star Wars: Knights of the Old Republic",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/star-wars-knights-of-the-old-republic.jpg",
    "price": 29.99,
    "available": true,
    "order": 188
  },
  {
    "id": "star-wars-knights-of-the-old-republic-ii",
    "name": "Star Wars: Knights of the Old Republic II",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/star-wars-knights-of-the-old-republic-ii.avif",
    "price": 29.99,
    "available": true,
    "order": 189
  },
  {
    "id": "the-elder-scrolls-iv-oblivion",
    "name": "The Elder Scrolls IV: Oblivion",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-elder-scrolls-iv-oblivion.jpg",
    "price": 29.99,
    "available": true,
    "order": 190
  },
  {
    "id": "the-elder-scrolls-v-skyrim",
    "name": "The Elder Scrolls V: Skyrim",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-elder-scrolls-v-skyrim.jpg",
    "price": 29.99,
    "available": true,
    "order": 191
  },
  {
    "id": "the-witcher",
    "name": "The Witcher",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-witcher.jpg",
    "price": 29.99,
    "available": true,
    "order": 192
  },
  {
    "id": "the-witcher-2",
    "name": "The Witcher 2",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-witcher-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 193
  },
  {
    "id": "the-witcher-3-wild-hunt",
    "name": "The Witcher 3: Wild Hunt",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-witcher-3-wild-hunt.jpg",
    "price": 29.99,
    "available": true,
    "order": 194
  },
  {
    "id": "torchlight",
    "name": "Torchlight",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/torchlight.jpg",
    "price": 29.99,
    "available": true,
    "order": 195
  },
  {
    "id": "torchlight-ii",
    "name": "Torchlight II",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/torchlight-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 196
  },
  {
    "id": "torchlight-iii",
    "name": "Torchlight III",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/torchlight-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 197
  },
  {
    "id": "v-rising",
    "name": "V Rising",
    "categories": [
      "RPG",
      "SOBREVIVÊNCIA",
      "FANTASIA"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/v-rising.jpg",
    "price": 29.99,
    "available": true,
    "order": 198
  },
  {
    "id": "warhammer-40-000-rogue-trader",
    "name": "Warhammer 40,000: Rogue Trader",
    "categories": [
      "RPG"
    ],
    "desc": "RPG, progressão e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/warhammer-40-000-rogue-trader.jpg",
    "price": 29.99,
    "available": true,
    "order": 199
  },
  {
    "id": "assetto-corsa",
    "name": "Assetto Corsa",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assetto-corsa.jpg",
    "price": 29.99,
    "available": true,
    "order": 200
  },
  {
    "id": "assetto-corsa-competizione",
    "name": "Assetto Corsa Competizione",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/assetto-corsa-competizione.jpg",
    "price": 29.99,
    "available": true,
    "order": 201
  },
  {
    "id": "beamng-drive",
    "name": "BeamNG.drive",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/beamng-drive.jpg",
    "price": 29.99,
    "available": true,
    "order": 202
  },
  {
    "id": "carx-drift-racing-online",
    "name": "CarX Drift Racing Online",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/carx-drift-racing-online.jpg",
    "price": 29.99,
    "available": true,
    "order": 203
  },
  {
    "id": "dirt-3",
    "name": "Dirt 3",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dirt-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 204
  },
  {
    "id": "dirt-4",
    "name": "Dirt 4",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dirt-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 205
  },
  {
    "id": "dirt-rally",
    "name": "Dirt Rally",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dirt-rally.jpg",
    "price": 29.99,
    "available": true,
    "order": 206
  },
  {
    "id": "dirt-rally-2-0",
    "name": "Dirt Rally 2.0",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dirt-rally-2-0.jpg",
    "price": 29.99,
    "available": true,
    "order": 207
  },
  {
    "id": "ea-sports-wrc",
    "name": "EA Sports WRC",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ea-sports-wrc.jpg",
    "price": 29.99,
    "available": true,
    "order": 208
  },
  {
    "id": "f1-22",
    "name": "F1 22",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/f1-22.jpg",
    "price": 29.99,
    "available": true,
    "order": 209
  },
  {
    "id": "f1-23",
    "name": "F1 23",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/f1-23.jpg",
    "price": 29.99,
    "available": true,
    "order": 210
  },
  {
    "id": "f1-24",
    "name": "F1 24",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/f1-24.jpg",
    "price": 29.99,
    "available": true,
    "order": 211
  },
  {
    "id": "f1-25",
    "name": "F1 25",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/f1-25.jpg",
    "price": 29.99,
    "available": true,
    "order": 212
  },
  {
    "id": "f1-26",
    "name": "F1 26",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/2488620/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 213
  },
  {
    "id": "forza-horizon-4",
    "name": "Forza Horizon 4",
    "categories": [
      "CORRIDA",
      "MUNDO ABERTO"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/forza-horizon-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 214
  },
  {
    "id": "forza-horizon-5",
    "name": "Forza Horizon 5",
    "categories": [
      "CORRIDA",
      "MUNDO ABERTO"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/forza-horizon-5.jpg",
    "price": 29.99,
    "available": true,
    "order": 215
  },
  {
    "id": "forza-motorsport",
    "name": "Forza Motorsport",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/forza-motorsport.jpg",
    "price": 29.99,
    "available": true,
    "order": 216
  },
  {
    "id": "grid",
    "name": "GRID",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/grid.jpg",
    "price": 29.99,
    "available": true,
    "order": 217
  },
  {
    "id": "grid-2",
    "name": "GRID 2",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/grid-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 218
  },
  {
    "id": "grid-legends",
    "name": "GRID Legends",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/grid-legends.jpg",
    "price": 29.99,
    "available": true,
    "order": 219
  },
  {
    "id": "hot-wheels-unleashed",
    "name": "Hot Wheels Unleashed",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hot-wheels-unleashed.jpg",
    "price": 29.99,
    "available": true,
    "order": 220
  },
  {
    "id": "hot-wheels-unleashed-2",
    "name": "Hot Wheels Unleashed 2",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hot-wheels-unleashed-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 221
  },
  {
    "id": "need-for-speed-heat",
    "name": "Need for Speed Heat",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/need-for-speed-heat.jpg",
    "price": 29.99,
    "available": true,
    "order": 222
  },
  {
    "id": "need-for-speed-hot-pursuit",
    "name": "Need for Speed Hot Pursuit",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/need-for-speed-hot-pursuit.jpg",
    "price": 29.99,
    "available": true,
    "order": 223
  },
  {
    "id": "need-for-speed-payback",
    "name": "Need for Speed Payback",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/need-for-speed-payback.jpg",
    "price": 29.99,
    "available": true,
    "order": 224
  },
  {
    "id": "need-for-speed-rivals",
    "name": "Need for Speed Rivals",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/need-for-speed-rivals.jpg",
    "price": 29.99,
    "available": true,
    "order": 225
  },
  {
    "id": "need-for-speed-unbound",
    "name": "Need for Speed Unbound",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/need-for-speed-unbound.jpg",
    "price": 29.99,
    "available": true,
    "order": 226
  },
  {
    "id": "project-cars",
    "name": "Project CARS",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/234630/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 227
  },
  {
    "id": "project-cars-2",
    "name": "Project CARS 2",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/project-cars-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 228
  },
  {
    "id": "project-cars-3",
    "name": "Project CARS 3",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/project-cars-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 229
  },
  {
    "id": "ride",
    "name": "Ride",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ride.jpg",
    "price": 29.99,
    "available": true,
    "order": 230
  },
  {
    "id": "ride-2",
    "name": "Ride 2",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ride-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 231
  },
  {
    "id": "ride-3",
    "name": "Ride 3",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ride-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 232
  },
  {
    "id": "ride-4",
    "name": "Ride 4",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ride-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 233
  },
  {
    "id": "ride-5",
    "name": "Ride 5",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ride-5.jpg",
    "price": 29.99,
    "available": true,
    "order": 234
  },
  {
    "id": "snowrunner",
    "name": "SnowRunner",
    "categories": [
      "CORRIDA",
      "SIMULAÇÃO"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/snowrunner.jpg",
    "price": 29.99,
    "available": true,
    "order": 235
  },
  {
    "id": "sonic-all-stars-racing-transformed",
    "name": "Sonic & All-Stars Racing Transformed",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/sonic-and-all-stars-racing-transformed.jpg",
    "price": 29.99,
    "available": true,
    "order": 236
  },
  {
    "id": "the-crew",
    "name": "The Crew",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/241560/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 237
  },
  {
    "id": "the-crew-2",
    "name": "The Crew 2",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/646910/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 238
  },
  {
    "id": "trackmania",
    "name": "Trackmania",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/2225070/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 239
  },
  {
    "id": "wreckfest",
    "name": "Wreckfest",
    "categories": [
      "CORRIDA"
    ],
    "desc": "Velocidade, carros e competição.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wreckfest.jpg",
    "price": 29.99,
    "available": true,
    "order": 240
  },
  {
    "id": "american-truck-simulator",
    "name": "American Truck Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/american-truck-simulator.jpg",
    "price": 29.99,
    "available": true,
    "order": 241
  },
  {
    "id": "car-mechanic-simulator",
    "name": "Car Mechanic Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/car-mechanic-simulator.jpg",
    "price": 29.99,
    "available": true,
    "order": 242
  },
  {
    "id": "cities-skylines",
    "name": "Cities: Skylines",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/cities-skylines.jpg",
    "price": 29.99,
    "available": true,
    "order": 243
  },
  {
    "id": "cities-skylines-ii",
    "name": "Cities: Skylines II",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/cities-skylines-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 244
  },
  {
    "id": "construction-simulator",
    "name": "Construction Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/construction-simulator.jpg",
    "price": 29.99,
    "available": true,
    "order": 245
  },
  {
    "id": "cooking-simulator",
    "name": "Cooking Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/cooking-simulator.jpg",
    "price": 29.99,
    "available": true,
    "order": 246
  },
  {
    "id": "euro-truck-simulator-2",
    "name": "Euro Truck Simulator 2",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/euro-truck-simulator-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 247
  },
  {
    "id": "farming-simulator-19",
    "name": "Farming Simulator 19",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/farming-simulator-19.jpg",
    "price": 29.99,
    "available": true,
    "order": 248
  },
  {
    "id": "farming-simulator-22",
    "name": "Farming Simulator 22",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/farming-simulator-22.jpg",
    "price": 29.99,
    "available": true,
    "order": 249
  },
  {
    "id": "farming-simulator-25",
    "name": "Farming Simulator 25",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/farming-simulator-25.jpg",
    "price": 29.99,
    "available": true,
    "order": 250
  },
  {
    "id": "gas-station-simulator",
    "name": "Gas Station Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/gas-station-simulator.jpg",
    "price": 29.99,
    "available": true,
    "order": 251
  },
  {
    "id": "house-flipper",
    "name": "House Flipper",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/house-flipper.jpg",
    "price": 29.99,
    "available": true,
    "order": 252
  },
  {
    "id": "house-flipper-2",
    "name": "House Flipper 2",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/house-flipper-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 253
  },
  {
    "id": "microsoft-flight-simulator",
    "name": "Microsoft Flight Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/microsoft-flight-simulator.jpg",
    "price": 29.99,
    "available": true,
    "order": 254
  },
  {
    "id": "pc-building-simulator",
    "name": "PC Building Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/pc-building-simulator.jpg",
    "price": 29.99,
    "available": true,
    "order": 255
  },
  {
    "id": "pc-building-simulator-2",
    "name": "PC Building Simulator 2",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/pc-building-simulator-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 256
  },
  {
    "id": "planet-coaster",
    "name": "Planet Coaster",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/planet-coaster.jpg",
    "price": 29.99,
    "available": true,
    "order": 257
  },
  {
    "id": "planet-coaster-2",
    "name": "Planet Coaster 2",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/planet-coaster-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 258
  },
  {
    "id": "planet-zoo",
    "name": "Planet Zoo",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/planet-zoo.jpg",
    "price": 29.99,
    "available": true,
    "order": 259
  },
  {
    "id": "powerwash-simulator",
    "name": "PowerWash Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/1290000/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 260
  },
  {
    "id": "project-hospital",
    "name": "Project Hospital",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/project-hospital.jpg",
    "price": 29.99,
    "available": true,
    "order": 261
  },
  {
    "id": "supermarket-simulator",
    "name": "Supermarket Simulator",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/supermarket-simulator.jpg",
    "price": 29.99,
    "available": true,
    "order": 262
  },
  {
    "id": "the-sims-3",
    "name": "The Sims 3",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-sims-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 263
  },
  {
    "id": "the-sims-4",
    "name": "The Sims 4",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-sims-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 264
  },
  {
    "id": "two-point-campus",
    "name": "Two Point Campus",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/two-point-campus.jpg",
    "price": 29.99,
    "available": true,
    "order": 265
  },
  {
    "id": "two-point-hospital",
    "name": "Two Point Hospital",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/two-point-hospital.jpg",
    "price": 29.99,
    "available": true,
    "order": 266
  },
  {
    "id": "universe-sandbox",
    "name": "Universe Sandbox",
    "categories": [
      "SIMULAÇÃO"
    ],
    "desc": "Simulação, gestão e experiências realistas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/universe-sandbox.jpg",
    "price": 29.99,
    "available": true,
    "order": 267
  },
  {
    "id": "alien-isolation",
    "name": "Alien: Isolation",
    "categories": [
      "TERROR / HORROR",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/alien-isolation.jpg",
    "price": 29.99,
    "available": true,
    "order": 268
  },
  {
    "id": "amnesia-the-dark-descent",
    "name": "Amnesia: The Dark Descent",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/amnesia-the-dark-descent.jpg",
    "price": 29.99,
    "available": true,
    "order": 269
  },
  {
    "id": "amnesia-rebirth",
    "name": "Amnesia: Rebirth",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/amnesia-rebirth.jpg",
    "price": 29.99,
    "available": true,
    "order": 270
  },
  {
    "id": "amnesia-the-bunker",
    "name": "Amnesia: The Bunker",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/amnesia-the-bunker.jpg",
    "price": 29.99,
    "available": true,
    "order": 271
  },
  {
    "id": "blair-witch",
    "name": "Blair Witch",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/blair-witch.jpg",
    "price": 29.99,
    "available": true,
    "order": 272
  },
  {
    "id": "dead-by-daylight",
    "name": "Dead by Daylight",
    "categories": [
      "TERROR / HORROR",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dead-by-daylight.jpg",
    "price": 29.99,
    "available": true,
    "order": 273
  },
  {
    "id": "dead-space",
    "name": "Dead Space",
    "categories": [
      "TERROR / HORROR",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dead-space.jpg",
    "price": 29.99,
    "available": true,
    "order": 274
  },
  {
    "id": "dead-space-2",
    "name": "Dead Space 2",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dead-space-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 275
  },
  {
    "id": "dead-space-3",
    "name": "Dead Space 3",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dead-space-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 276
  },
  {
    "id": "dead-space-remake",
    "name": "Dead Space Remake",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/1693980/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 277
  },
  {
    "id": "devour",
    "name": "DEVOUR",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/devour.jpg",
    "price": 29.99,
    "available": true,
    "order": 278
  },
  {
    "id": "dying-light",
    "name": "Dying Light",
    "categories": [
      "TERROR / HORROR",
      "MUNDO ABERTO"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dying-light.jpg",
    "price": 29.99,
    "available": true,
    "order": 279
  },
  {
    "id": "dying-light-2",
    "name": "Dying Light 2",
    "categories": [
      "TERROR / HORROR",
      "MUNDO ABERTO"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dying-light-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 280
  },
  {
    "id": "f-e-a-r",
    "name": "F.E.A.R.",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/f-e-a-r.jpg",
    "price": 29.99,
    "available": true,
    "order": 281
  },
  {
    "id": "f-e-a-r-2",
    "name": "F.E.A.R. 2",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/f-e-a-r-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 282
  },
  {
    "id": "f-e-a-r-3",
    "name": "F.E.A.R. 3",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/21100/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 283
  },
  {
    "id": "five-nights-at-freddy-s",
    "name": "Five Nights at Freddy's",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/five-nights-at-freddys.jpg",
    "price": 29.99,
    "available": true,
    "order": 284
  },
  {
    "id": "five-nights-at-freddy-s-2",
    "name": "Five Nights at Freddy's 2",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/five-nights-at-freddys-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 285
  },
  {
    "id": "five-nights-at-freddy-s-3",
    "name": "Five Nights at Freddy's 3",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/five-nights-at-freddys-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 286
  },
  {
    "id": "five-nights-at-freddy-s-4",
    "name": "Five Nights at Freddy's 4",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/five-nights-at-freddys-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 287
  },
  {
    "id": "lethal-company",
    "name": "Lethal Company",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/lethal-company.jpg",
    "price": 29.99,
    "available": true,
    "order": 288
  },
  {
    "id": "little-nightmares",
    "name": "Little Nightmares",
    "categories": [
      "TERROR / HORROR",
      "INDIE"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/little-nightmares.jpg",
    "price": 29.99,
    "available": true,
    "order": 289
  },
  {
    "id": "little-nightmares-ii",
    "name": "Little Nightmares II",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/little-nightmares-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 290
  },
  {
    "id": "outlast",
    "name": "Outlast",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/outlast.jpg",
    "price": 29.99,
    "available": true,
    "order": 291
  },
  {
    "id": "outlast-2",
    "name": "Outlast 2",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/414700/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 292
  },
  {
    "id": "phasmophobia",
    "name": "Phasmophobia",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/phasmophobia.jpg",
    "price": 29.99,
    "available": true,
    "order": 293
  },
  {
    "id": "poppy-playtime",
    "name": "Poppy Playtime",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/poppy-playtime.jpg",
    "price": 29.99,
    "available": true,
    "order": 294
  },
  {
    "id": "resident-evil",
    "name": "Resident Evil",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/resident-evil.jpg",
    "price": 29.99,
    "available": true,
    "order": 295
  },
  {
    "id": "resident-evil-2",
    "name": "Resident Evil 2",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/resident-evil-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 296
  },
  {
    "id": "resident-evil-3",
    "name": "Resident Evil 3",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/resident-evil-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 297
  },
  {
    "id": "resident-evil-4",
    "name": "Resident Evil 4",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/resident-evil-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 298
  },
  {
    "id": "resident-evil-7",
    "name": "Resident Evil 7",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/resident-evil-7.jpg",
    "price": 29.99,
    "available": true,
    "order": 299
  },
  {
    "id": "resident-evil-village",
    "name": "Resident Evil Village",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/resident-evil-village.jpg",
    "price": 29.99,
    "available": true,
    "order": 300
  },
  {
    "id": "silent-hill-2",
    "name": "Silent Hill 2",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/silent-hill-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 301
  },
  {
    "id": "soma",
    "name": "SOMA",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/soma.jpg",
    "price": 29.99,
    "available": true,
    "order": 302
  },
  {
    "id": "the-callisto-protocol",
    "name": "The Callisto Protocol",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-callisto-protocol.jpg",
    "price": 29.99,
    "available": true,
    "order": 303
  },
  {
    "id": "the-evil-within",
    "name": "The Evil Within",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-evil-within.jpg",
    "price": 29.99,
    "available": true,
    "order": 304
  },
  {
    "id": "the-evil-within-2",
    "name": "The Evil Within 2",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-evil-within-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 305
  },
  {
    "id": "visage",
    "name": "Visage",
    "categories": [
      "TERROR / HORROR"
    ],
    "desc": "Tensão, suspense e horror.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/visage.jpg",
    "price": 29.99,
    "available": true,
    "order": 306
  },
  {
    "id": "7-days-to-die",
    "name": "7 Days to Die",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/7-days-to-die.jpg",
    "price": 29.99,
    "available": true,
    "order": 307
  },
  {
    "id": "ark-survival-evolved",
    "name": "ARK: Survival Evolved",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ark-survival-evolved.jpg",
    "price": 29.99,
    "available": true,
    "order": 308
  },
  {
    "id": "ark-survival-ascended",
    "name": "ARK: Survival Ascended",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ark-survival-ascended.jpg",
    "price": 29.99,
    "available": true,
    "order": 309
  },
  {
    "id": "conan-exiles",
    "name": "Conan Exiles",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/conan-exiles.jpg",
    "price": 29.99,
    "available": true,
    "order": 310
  },
  {
    "id": "dayz",
    "name": "DayZ",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dayz.jpg",
    "price": 29.99,
    "available": true,
    "order": 311
  },
  {
    "id": "don-t-starve",
    "name": "Don't Starve",
    "categories": [
      "SOBREVIVÊNCIA",
      "INDIE"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dont-starve.jpg",
    "price": 29.99,
    "available": true,
    "order": 312
  },
  {
    "id": "don-t-starve-together",
    "name": "Don't Starve Together",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dont-starve-together.jpg",
    "price": 29.99,
    "available": true,
    "order": 313
  },
  {
    "id": "enshrouded",
    "name": "Enshrouded",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/enshrouded.jpg",
    "price": 29.99,
    "available": true,
    "order": 314
  },
  {
    "id": "green-hell",
    "name": "Green Hell",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/815370/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 315
  },
  {
    "id": "icarus",
    "name": "Icarus",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/icarus.jpg",
    "price": 29.99,
    "available": true,
    "order": 316
  },
  {
    "id": "palworld",
    "name": "Palworld",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/palworld.jpg",
    "price": 29.99,
    "available": true,
    "order": 317
  },
  {
    "id": "project-zomboid",
    "name": "Project Zomboid",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/project-zomboid.jpg",
    "price": 29.99,
    "available": true,
    "order": 318
  },
  {
    "id": "raft",
    "name": "Raft",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/raft.jpg",
    "price": 29.99,
    "available": true,
    "order": 319
  },
  {
    "id": "rust",
    "name": "Rust",
    "categories": [
      "SOBREVIVÊNCIA",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/rust.jpg",
    "price": 29.99,
    "available": true,
    "order": 320
  },
  {
    "id": "sons-of-the-forest",
    "name": "Sons of the Forest",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/sons-of-the-forest.jpg",
    "price": 29.99,
    "available": true,
    "order": 321
  },
  {
    "id": "subnautica",
    "name": "Subnautica",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/subnautica.jpg",
    "price": 29.99,
    "available": true,
    "order": 322
  },
  {
    "id": "subnautica-below-zero",
    "name": "Subnautica: Below Zero",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/subnautica-below-zero.jpg",
    "price": 29.99,
    "available": true,
    "order": 323
  },
  {
    "id": "the-forest",
    "name": "The Forest",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-forest.jpg",
    "price": 29.99,
    "available": true,
    "order": 324
  },
  {
    "id": "valheim",
    "name": "Valheim",
    "categories": [
      "SOBREVIVÊNCIA"
    ],
    "desc": "Sobrevivência, exploração e recursos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/valheim.jpg",
    "price": 29.99,
    "available": true,
    "order": 325
  },
  {
    "id": "age-of-empires-ii-definitive-edition",
    "name": "Age of Empires II: Definitive Edition",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/age-of-empires-ii-definitive-edition.jpg",
    "price": 29.99,
    "available": true,
    "order": 326
  },
  {
    "id": "age-of-empires-iii-definitive-edition",
    "name": "Age of Empires III: Definitive Edition",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/933110/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 327
  },
  {
    "id": "age-of-empires-iv",
    "name": "Age of Empires IV",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/age-of-empires-iv.jpg",
    "price": 29.99,
    "available": true,
    "order": 328
  },
  {
    "id": "age-of-mythology-retold",
    "name": "Age of Mythology: Retold",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/age-of-mythology-retold.jpg",
    "price": 29.99,
    "available": true,
    "order": 329
  },
  {
    "id": "civilization-v",
    "name": "Civilization V",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/civilization-v.jpg",
    "price": 29.99,
    "available": true,
    "order": 330
  },
  {
    "id": "civilization-vi",
    "name": "Civilization VI",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/civilization-vi.jpg",
    "price": 29.99,
    "available": true,
    "order": 331
  },
  {
    "id": "civilization-vii",
    "name": "Civilization VII",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/civilization-vii.jpg",
    "price": 29.99,
    "available": true,
    "order": 332
  },
  {
    "id": "company-of-heroes",
    "name": "Company of Heroes",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/company-of-heroes.jpg",
    "price": 29.99,
    "available": true,
    "order": 333
  },
  {
    "id": "company-of-heroes-2",
    "name": "Company of Heroes 2",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/company-of-heroes-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 334
  },
  {
    "id": "company-of-heroes-3",
    "name": "Company of Heroes 3",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/company-of-heroes-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 335
  },
  {
    "id": "crusader-kings-ii",
    "name": "Crusader Kings II",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/crusader-kings-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 336
  },
  {
    "id": "crusader-kings-iii",
    "name": "Crusader Kings III",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/crusader-kings-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 337
  },
  {
    "id": "europa-universalis-iv",
    "name": "Europa Universalis IV",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/europa-universalis-iv.jpg",
    "price": 29.99,
    "available": true,
    "order": 338
  },
  {
    "id": "europa-universalis-v",
    "name": "Europa Universalis V",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/europa-universalis-v.jpg",
    "price": 29.99,
    "available": true,
    "order": 339
  },
  {
    "id": "hearts-of-iron-iv",
    "name": "Hearts of Iron IV",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hearts-of-iron-iv.jpg",
    "price": 29.99,
    "available": true,
    "order": 340
  },
  {
    "id": "homeworld-remastered",
    "name": "Homeworld Remastered",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/homeworld-remastered.jpg",
    "price": 29.99,
    "available": true,
    "order": 341
  },
  {
    "id": "homeworld-3",
    "name": "Homeworld 3",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/homeworld-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 342
  },
  {
    "id": "into-the-breach",
    "name": "Into the Breach",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/into-the-breach.jpg",
    "price": 29.99,
    "available": true,
    "order": 343
  },
  {
    "id": "manor-lords",
    "name": "Manor Lords",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/manor-lords.jpg",
    "price": 29.99,
    "available": true,
    "order": 344
  },
  {
    "id": "northgard",
    "name": "Northgard",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/northgard.jpg",
    "price": 29.99,
    "available": true,
    "order": 345
  },
  {
    "id": "rimworld",
    "name": "RimWorld",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/rimworld.jpg",
    "price": 29.99,
    "available": true,
    "order": 346
  },
  {
    "id": "sid-meier-s-civilization",
    "name": "Sid Meier's Civilization",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/289070/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 347
  },
  {
    "id": "starcraft",
    "name": "StarCraft",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/3476660/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 348
  },
  {
    "id": "starcraft-ii",
    "name": "StarCraft II",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/starcraft-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 349
  },
  {
    "id": "stellaris",
    "name": "Stellaris",
    "categories": [
      "ESTRATÉGIA",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/stellaris.jpg",
    "price": 29.99,
    "available": true,
    "order": 350
  },
  {
    "id": "total-war-rome-ii",
    "name": "Total War: Rome II",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/total-war-rome-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 351
  },
  {
    "id": "total-war-three-kingdoms",
    "name": "Total War: Three Kingdoms",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/total-war-three-kingdoms.jpg",
    "price": 29.99,
    "available": true,
    "order": 352
  },
  {
    "id": "total-war-warhammer",
    "name": "Total War: Warhammer",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/total-war-warhammer.jpg",
    "price": 29.99,
    "available": true,
    "order": 353
  },
  {
    "id": "total-war-warhammer-ii",
    "name": "Total War: Warhammer II",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/total-war-warhammer-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 354
  },
  {
    "id": "total-war-warhammer-iii",
    "name": "Total War: Warhammer III",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/1142710/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 355
  },
  {
    "id": "xcom-enemy-unknown",
    "name": "XCOM: Enemy Unknown",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/xcom-enemy-unknown.jpg",
    "price": 29.99,
    "available": true,
    "order": 356
  },
  {
    "id": "xcom-2",
    "name": "XCOM 2",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia, planejamento e gestão.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/xcom-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 357
  },
  {
    "id": "ea-sports-fc-24",
    "name": "EA SPORTS FC 24",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ea-sports-fc-24.jpg",
    "price": 29.99,
    "available": true,
    "order": 358
  },
  {
    "id": "ea-sports-fc-25",
    "name": "EA SPORTS FC 25",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ea-sports-fc-25.jpg",
    "price": 29.99,
    "available": true,
    "order": 359
  },
  {
    "id": "ea-sports-fc-26",
    "name": "EA SPORTS FC 26",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/2669320/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 360
  },
  {
    "id": "ea-sports-fc-27",
    "name": "EA SPORTS FC 27",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ea-sports-fc-27.jpg",
    "price": 29.99,
    "available": true,
    "order": 361
  },
  {
    "id": "efootball",
    "name": "eFootball",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/efootball.jpg",
    "price": 29.99,
    "available": true,
    "order": 362
  },
  {
    "id": "football-manager-2024",
    "name": "Football Manager 2024",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/football-manager-2024.jpg",
    "price": 29.99,
    "available": true,
    "order": 363
  },
  {
    "id": "football-manager-2025",
    "name": "Football Manager 2025",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/2252570/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 364
  },
  {
    "id": "football-manager-2026",
    "name": "Football Manager 2026",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/football-manager-2026.jpg",
    "price": 29.99,
    "available": true,
    "order": 365
  },
  {
    "id": "madden-nfl",
    "name": "Madden NFL",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/madden-nfl.jpg",
    "price": 29.99,
    "available": true,
    "order": 366
  },
  {
    "id": "nba-2k23",
    "name": "NBA 2K23",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/nba-2k23.jpg",
    "price": 29.99,
    "available": true,
    "order": 367
  },
  {
    "id": "nba-2k24",
    "name": "NBA 2K24",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/nba-2k24.jpg",
    "price": 29.99,
    "available": true,
    "order": 368
  },
  {
    "id": "nba-2k25",
    "name": "NBA 2K25",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/nba-2k25.jpg",
    "price": 29.99,
    "available": true,
    "order": 369
  },
  {
    "id": "nba-2k26",
    "name": "NBA 2K26",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/nba-2k26.jpg",
    "price": 29.99,
    "available": true,
    "order": 370
  },
  {
    "id": "nba-2k27",
    "name": "NBA 2K27",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/nba-2k27.jpg",
    "price": 29.99,
    "available": true,
    "order": 371
  },
  {
    "id": "pga-tour",
    "name": "PGA TOUR",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/pga-tour.jpg",
    "price": 29.99,
    "available": true,
    "order": 372
  },
  {
    "id": "tennis-manager",
    "name": "Tennis Manager",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/tennis-manager.jpg",
    "price": 29.99,
    "available": true,
    "order": 373
  },
  {
    "id": "tony-hawk-s-pro-skater-1-2",
    "name": "Tony Hawk's Pro Skater 1 + 2",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/tony-hawks-pro-skater-1-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 374
  },
  {
    "id": "wwe-2k22",
    "name": "WWE 2K22",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wwe-2k22.jpg",
    "price": 29.99,
    "available": true,
    "order": 375
  },
  {
    "id": "wwe-2k23",
    "name": "WWE 2K23",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wwe-2k23.jpg",
    "price": 29.99,
    "available": true,
    "order": 376
  },
  {
    "id": "wwe-2k24",
    "name": "WWE 2K24",
    "categories": [
      "ESPORTES",
      "LUTA"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wwe-2k24.jpg",
    "price": 29.99,
    "available": true,
    "order": 377
  },
  {
    "id": "wwe-2k25",
    "name": "WWE 2K25",
    "categories": [
      "ESPORTES",
      "LUTA"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wwe-2k25.jpg",
    "price": 29.99,
    "available": true,
    "order": 378
  },
  {
    "id": "wwe-2k26",
    "name": "WWE 2K26",
    "categories": [
      "ESPORTES"
    ],
    "desc": "Esportes, competição e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/wwe-2k26.jpg",
    "price": 29.99,
    "available": true,
    "order": 379
  },
  {
    "id": "brawlhalla",
    "name": "Brawlhalla",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/brawlhalla.jpg",
    "price": 29.99,
    "available": true,
    "order": 380
  },
  {
    "id": "dragon-ball-fighterz",
    "name": "Dragon Ball FighterZ",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dragon-ball-fighterz.jpg",
    "price": 29.99,
    "available": true,
    "order": 381
  },
  {
    "id": "dragon-ball-sparking-zero",
    "name": "Dragon Ball: Sparking! ZERO",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dragon-ball-sparking-zero.jpg",
    "price": 29.99,
    "available": true,
    "order": 382
  },
  {
    "id": "guilty-gear-strive",
    "name": "Guilty Gear -Strive-",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/guilty-gear-strive.jpg",
    "price": 29.99,
    "available": true,
    "order": 383
  },
  {
    "id": "injustice",
    "name": "Injustice",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/injustice.jpg",
    "price": 29.99,
    "available": true,
    "order": 384
  },
  {
    "id": "injustice-2",
    "name": "Injustice 2",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/injustice-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 385
  },
  {
    "id": "mortal-kombat-11",
    "name": "Mortal Kombat 11",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/976310/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 386
  },
  {
    "id": "mortal-kombat-1",
    "name": "Mortal Kombat 1",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/mortal-kombat-1.jpg",
    "price": 29.99,
    "available": true,
    "order": 387
  },
  {
    "id": "naruto-shippuden-ultimate-ninja-storm",
    "name": "Naruto Shippuden: Ultimate Ninja Storm",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/naruto-shippuden-ultimate-ninja-storm.jpg",
    "price": 29.99,
    "available": true,
    "order": 388
  },
  {
    "id": "naruto-shippuden-ultimate-ninja-storm-2",
    "name": "Naruto Shippuden: Ultimate Ninja Storm 2",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/naruto-shippuden-ultimate-ninja-storm-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 389
  },
  {
    "id": "naruto-shippuden-ultimate-ninja-storm-3",
    "name": "Naruto Shippuden: Ultimate Ninja Storm 3",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/naruto-shippuden-ultimate-ninja-storm-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 390
  },
  {
    "id": "naruto-shippuden-ultimate-ninja-storm-4",
    "name": "Naruto Shippuden: Ultimate Ninja Storm 4",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/naruto-shippuden-ultimate-ninja-storm-4.jpg",
    "price": 29.99,
    "available": true,
    "order": 391
  },
  {
    "id": "street-fighter-iv",
    "name": "Street Fighter IV",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/street-fighter-iv.jpg",
    "price": 29.99,
    "available": true,
    "order": 392
  },
  {
    "id": "street-fighter-v",
    "name": "Street Fighter V",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/street-fighter-v.jpg",
    "price": 29.99,
    "available": true,
    "order": 393
  },
  {
    "id": "street-fighter-6",
    "name": "Street Fighter 6",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/street-fighter-6.jpg",
    "price": 29.99,
    "available": true,
    "order": 394
  },
  {
    "id": "tekken-7",
    "name": "Tekken 7",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/tekken-7.jpg",
    "price": 29.99,
    "available": true,
    "order": 395
  },
  {
    "id": "tekken-8",
    "name": "Tekken 8",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/tekken-8.jpg",
    "price": 29.99,
    "available": true,
    "order": 396
  },
  {
    "id": "ufc",
    "name": "UFC",
    "categories": [
      "LUTA"
    ],
    "desc": "Combate, luta e confrontos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ufc.jpg",
    "price": 29.99,
    "available": true,
    "order": 397
  },
  {
    "id": "days-gone",
    "name": "Days Gone",
    "categories": [
      "MUNDO ABERTO"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/days-gone.jpg",
    "price": 29.99,
    "available": true,
    "order": 398
  },
  {
    "id": "grand-theft-auto-iii",
    "name": "Grand Theft Auto III",
    "categories": [
      "MUNDO ABERTO"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/grand-theft-auto-iii.jpg",
    "price": 29.99,
    "available": true,
    "order": 399
  },
  {
    "id": "grand-theft-auto-iv",
    "name": "Grand Theft Auto IV",
    "categories": [
      "MUNDO ABERTO"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/grand-theft-auto-iv.jpg",
    "price": 29.99,
    "available": true,
    "order": 400
  },
  {
    "id": "grand-theft-auto-v",
    "name": "Grand Theft Auto V",
    "categories": [
      "MUNDO ABERTO"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/grand-theft-auto-v.jpg",
    "price": 29.99,
    "available": true,
    "order": 401
  },
  {
    "id": "grand-theft-auto-san-andreas",
    "name": "Grand Theft Auto: San Andreas",
    "categories": [
      "MUNDO ABERTO"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/grand-theft-auto-san-andreas.jpg",
    "price": 29.99,
    "available": true,
    "order": 402
  },
  {
    "id": "marvel-s-spider-man",
    "name": "Marvel's Spider-Man",
    "categories": [
      "MUNDO ABERTO"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/1817070/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 403
  },
  {
    "id": "red-dead-redemption",
    "name": "Red Dead Redemption",
    "categories": [
      "MUNDO ABERTO"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/red-dead-redemption.jpg",
    "price": 29.99,
    "available": true,
    "order": 404
  },
  {
    "id": "red-dead-redemption-2",
    "name": "Red Dead Redemption 2",
    "categories": [
      "MUNDO ABERTO"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/red-dead-redemption-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 405
  },
  {
    "id": "skyrim",
    "name": "Skyrim",
    "categories": [
      "MUNDO ABERTO",
      "FANTASIA"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/skyrim.jpg",
    "price": 29.99,
    "available": true,
    "order": 406
  },
  {
    "id": "the-witcher-3",
    "name": "The Witcher 3",
    "categories": [
      "MUNDO ABERTO",
      "FANTASIA"
    ],
    "desc": "Exploração em mundo aberto.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/292030/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 407
  },
  {
    "id": "among-us",
    "name": "Among Us",
    "categories": [
      "MULTIPLAYER / ONLINE",
      "INDIE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/among-us.jpg",
    "price": 29.99,
    "available": true,
    "order": 408
  },
  {
    "id": "dota-2",
    "name": "Dota 2",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dota-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 409
  },
  {
    "id": "fall-guys",
    "name": "Fall Guys",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/fall-guys.jpg",
    "price": 29.99,
    "available": true,
    "order": 410
  },
  {
    "id": "fortnite",
    "name": "Fortnite",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/fortnite.jpg",
    "price": 29.99,
    "available": true,
    "order": 411
  },
  {
    "id": "gta-online",
    "name": "GTA Online",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/271590/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 412
  },
  {
    "id": "helldivers-2",
    "name": "Helldivers 2",
    "categories": [
      "FPS / Tiro",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Tiro cooperativo e ação.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/helldivers-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 413
  },
  {
    "id": "paladins",
    "name": "Paladins",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/paladins.jpg",
    "price": 29.99,
    "available": true,
    "order": 414
  },
  {
    "id": "red-dead-online",
    "name": "Red Dead Online",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/1404210/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 415
  },
  {
    "id": "rocket-league",
    "name": "Rocket League",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/rocket-league.jpg",
    "price": 29.99,
    "available": true,
    "order": 416
  },
  {
    "id": "sea-of-thieves",
    "name": "Sea of Thieves",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/1172620/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 417
  },
  {
    "id": "team-fortress-2",
    "name": "Team Fortress 2",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/team-fortress-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 418
  },
  {
    "id": "the-finals",
    "name": "The Finals",
    "categories": [
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "Multiplayer e experiências online.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-finals.jpg",
    "price": 29.99,
    "available": true,
    "order": 419
  },
  {
    "id": "balatro",
    "name": "Balatro",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/balatro.jpg",
    "price": 29.99,
    "available": true,
    "order": 420
  },
  {
    "id": "celeste",
    "name": "Celeste",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/celeste.jpg",
    "price": 29.99,
    "available": true,
    "order": 421
  },
  {
    "id": "cuphead",
    "name": "Cuphead",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/cuphead.jpg",
    "price": 29.99,
    "available": true,
    "order": 422
  },
  {
    "id": "dead-cells",
    "name": "Dead Cells",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/dead-cells.jpg",
    "price": 29.99,
    "available": true,
    "order": 423
  },
  {
    "id": "disco-elysium",
    "name": "Disco Elysium",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/disco-elysium.jpg",
    "price": 29.99,
    "available": true,
    "order": 424
  },
  {
    "id": "enter-the-gungeon",
    "name": "Enter the Gungeon",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/enter-the-gungeon.jpg",
    "price": 29.99,
    "available": true,
    "order": 425
  },
  {
    "id": "hades",
    "name": "Hades",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hades.jpg",
    "price": 29.99,
    "available": true,
    "order": 426
  },
  {
    "id": "hades-ii",
    "name": "Hades II",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hades-ii.jpg",
    "price": 29.99,
    "available": true,
    "order": 427
  },
  {
    "id": "hollow-knight",
    "name": "Hollow Knight",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hollow-knight.jpg",
    "price": 29.99,
    "available": true,
    "order": 428
  },
  {
    "id": "hotline-miami",
    "name": "Hotline Miami",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/hotline-miami.jpg",
    "price": 29.99,
    "available": true,
    "order": 429
  },
  {
    "id": "inside",
    "name": "Inside",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/inside.jpg",
    "price": 29.99,
    "available": true,
    "order": 430
  },
  {
    "id": "limbo",
    "name": "Limbo",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/limbo.jpg",
    "price": 29.99,
    "available": true,
    "order": 431
  },
  {
    "id": "ori-and-the-blind-forest",
    "name": "Ori and the Blind Forest",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ori-and-the-blind-forest.jpg",
    "price": 29.99,
    "available": true,
    "order": 432
  },
  {
    "id": "ori-and-the-will-of-the-wisps",
    "name": "Ori and the Will of the Wisps",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/ori-and-the-will-of-the-wisps.jpg",
    "price": 29.99,
    "available": true,
    "order": 433
  },
  {
    "id": "slay-the-spire",
    "name": "Slay the Spire",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/slay-the-spire.jpg",
    "price": 29.99,
    "available": true,
    "order": 434
  },
  {
    "id": "stardew-valley",
    "name": "Stardew Valley",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/stardew-valley.jpg",
    "price": 29.99,
    "available": true,
    "order": 435
  },
  {
    "id": "terraria",
    "name": "Terraria",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/terraria.jpg",
    "price": 29.99,
    "available": true,
    "order": 436
  },
  {
    "id": "the-binding-of-isaac-rebirth",
    "name": "The Binding of Isaac: Rebirth",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-binding-of-isaac-rebirth.jpg",
    "price": 29.99,
    "available": true,
    "order": 437
  },
  {
    "id": "undertale",
    "name": "Undertale",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/undertale.png",
    "price": 29.99,
    "available": true,
    "order": 438
  },
  {
    "id": "vampire-survivors",
    "name": "Vampire Survivors",
    "categories": [
      "INDIE"
    ],
    "desc": "Experiência independente e criativa.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/vampire-survivors.jpg",
    "price": 29.99,
    "available": true,
    "order": 439
  },
  {
    "id": "the-elder-scrolls-online",
    "name": "The Elder Scrolls Online",
    "categories": [
      "FANTASIA"
    ],
    "desc": "Fantasia, aventura e mundos mágicos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-elder-scrolls-online.jpg",
    "price": 29.99,
    "available": true,
    "order": 440
  },
  {
    "id": "world-of-warcraft",
    "name": "World of Warcraft",
    "categories": [
      "FANTASIA"
    ],
    "desc": "Fantasia, aventura e mundos mágicos.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/world-of-warcraft.jpg",
    "price": 29.99,
    "available": true,
    "order": 441
  },
  {
    "id": "deus-ex-human-revolution",
    "name": "Deus Ex: Human Revolution",
    "categories": [
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ficção científica e universos futuristas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/deus-ex-human-revolution.jpg",
    "price": 29.99,
    "available": true,
    "order": 442
  },
  {
    "id": "deus-ex-mankind-divided",
    "name": "Deus Ex: Mankind Divided",
    "categories": [
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ficção científica e universos futuristas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/deus-ex-mankind-divided.jpg",
    "price": 29.99,
    "available": true,
    "order": 443
  },
  {
    "id": "mass-effect-2",
    "name": "Mass Effect 2",
    "categories": [
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ficção científica e universos futuristas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/mass-effect-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 444
  },
  {
    "id": "mass-effect-3",
    "name": "Mass Effect 3",
    "categories": [
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ficção científica e universos futuristas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/mass-effect-3.jpg",
    "price": 29.99,
    "available": true,
    "order": 445
  },
  {
    "id": "no-man-s-sky",
    "name": "No Man's Sky",
    "categories": [
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ficção científica e universos futuristas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/no-mans-sky.jpg",
    "price": 29.99,
    "available": true,
    "order": 446
  },
  {
    "id": "prey",
    "name": "Prey",
    "categories": [
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ficção científica e universos futuristas.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/prey.jpg",
    "price": 29.99,
    "available": true,
    "order": 447
  },
  {
    "id": "the-outer-worlds",
    "name": "The Outer Worlds",
    "categories": [
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "Ficção científica e universos futuristas.",
    "image": "https://cdn.akamai.steamstatic.com/steam/apps/578650/header.jpg",
    "price": 29.99,
    "available": true,
    "order": 448
  },
  {
    "id": "age-of-empires-definitive-edition",
    "name": "Age of Empires: Definitive Edition",
    "categories": [
      "ESTRATÉGIA"
    ],
    "desc": "Estratégia e construção de impérios.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/age-of-empires-definitive-edition.jpg",
    "price": 29.99,
    "available": true,
    "order": 449
  },
  {
    "id": "far-cry-primal",
    "name": "Far Cry Primal",
    "categories": [
      "AÇÃO"
    ],
    "desc": "Ação, aventura e exploração.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/far-cry-primal.jpg",
    "price": 29.99,
    "available": true,
    "order": 450
  },
  {
    "id": "final-fantasy-xiv",
    "name": "Final Fantasy XIV",
    "categories": [
      "RPG",
      "MULTIPLAYER / ONLINE"
    ],
    "desc": "RPG online e aventura.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/final-fantasy-xiv.jpg",
    "price": 29.99,
    "available": true,
    "order": 451
  },
  {
    "id": "the-crew-motorfest",
    "name": "The Crew Motorfest",
    "categories": [
      "CORRIDA",
      "MUNDO ABERTO"
    ],
    "desc": "Corrida, carros e mundo aberto.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-crew-motorfest.jpg",
    "price": 29.99,
    "available": true,
    "order": 452
  },
  {
    "id": "soccer-manager-2025",
    "name": "Soccer Manager 2025",
    "categories": [
      "ESPORTES",
      "SIMULAÇÃO"
    ],
    "desc": "Gestão esportiva e carreira.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/soccer-manager-2025.jpg",
    "price": 29.99,
    "available": true,
    "order": 453
  },
  {
    "id": "the-outer-worlds-2",
    "name": "The Outer Worlds 2",
    "categories": [
      "RPG",
      "FICÇÃO CIENTÍFICA"
    ],
    "desc": "RPG e ficção científica.",
    "image": "https://jagamescompracarrinhov2.vercel.app/assets/games/the-outer-worlds-2.jpg",
    "price": 29.99,
    "available": true,
    "order": 454
  }
];
