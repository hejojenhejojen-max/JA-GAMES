export interface SteamCatalogGame {
  appid: number;
  id: string;
  name: string;
  image: string;
  fallbackImage: string | null;
  categories: string[];
  desc: string;
  metascore: string | null;
  steamPriceBrl: number | null;
  section?: string;
}

export interface SteamGameDetails {
  categories: string[];
  desc: string;
  image: string;
}

export async function searchSteamGames(query: string): Promise<SteamCatalogGame[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];
  const res = await fetch(`/api/steam/search?q=${encodeURIComponent(trimmed)}`);
  if (!res.ok) {
    throw new Error('Falha ao buscar jogos na Steam.');
  }
  const data = (await res.json()) as { games?: SteamCatalogGame[] };
  return Array.isArray(data.games) ? data.games : [];
}

export async function fetchSteamFeatured(): Promise<SteamCatalogGame[]> {
  const res = await fetch('/api/steam/featured');
  if (!res.ok) {
    throw new Error('Falha ao carregar destaques da Steam.');
  }
  const data = (await res.json()) as { games?: SteamCatalogGame[] };
  return Array.isArray(data.games) ? data.games : [];
}

export async function fetchSteamDetails(appid: number): Promise<SteamGameDetails> {
  const res = await fetch(`/api/steam/details?appid=${appid}`);
  if (!res.ok) {
    throw new Error('Falha ao buscar detalhes do jogo na Steam.');
  }
  return (await res.json()) as SteamGameDetails;
}
