import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

interface SteamSearchItem {
  id: number;
  name: string;
  tiny_image?: string;
  metascore?: string;
  price?: {
    currency?: string;
    initial?: number;
    final?: number;
  };
  type?: string;
}

interface NormalizedSteamGame {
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

interface CacheEntry<T> {
  expiresAt: number;
  data: T;
}

const searchCache = new Map<string, CacheEntry<NormalizedSteamGame[]>>();
const featuredCache: { entry: CacheEntry<NormalizedSteamGame[]> | null } = { entry: null };
const detailsCache = new Map<number, CacheEntry<{ categories: string[]; desc: string; image: string }>>();

const STEAM_HEADERS = {
  'User-Agent': 'Mozilla/5.0 (compatible; JAGamesStore/1.0)',
  Accept: 'application/json',
};

function steamHeaderUrl(appid: number): string {
  return `https://cdn.akamai.steamstatic.com/steam/apps/${appid}/header.jpg`;
}

function mapGenreToCategory(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower.includes('ação') || lower.includes('action')) return 'AÇÃO';
  if (lower.includes('rpg')) return 'RPG';
  if (lower.includes('estratég') || lower.includes('strategy')) return 'ESTRATÉGIA';
  if (lower.includes('corrida') || lower.includes('racing')) return 'CORRIDA';
  if (lower.includes('simula')) return 'SIMULAÇÃO';
  if (lower.includes('esporte') || lower.includes('sport')) return 'ESPORTES';
  if (lower.includes('indie')) return 'INDIE';
  if (lower.includes('multijogador') || lower.includes('multiplayer') || lower.includes('massivamente')) {
    return 'MULTIPLAYER / ONLINE';
  }
  if (lower.includes('terror') || lower.includes('horror')) return 'TERROR / HORROR';
  if (lower.includes('aventura') || lower.includes('adventure')) return 'MUNDO ABERTO';
  if (lower.includes('grátis') || lower.includes('free')) return 'MULTIPLAYER / ONLINE';
  return raw.toUpperCase().slice(0, 28);
}

function cleanHtml(text: string): string {
  return text.replace(/<[^>]*>/g, '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').trim();
}

const app = express();
app.disable('x-powered-by');
app.use(express.json());

// Live Steam Store Search (covers all Steam games)
app.get('/api/steam/search', async (req: Request, res: Response) => {
  const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (rawQuery.length < 2) {
    res.json({ games: [] });
    return;
  }
  const cacheKey = rawQuery.toLowerCase().slice(0, 80);
  const cached = searchCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.json({ games: cached.data });
    return;
  }

  try {
    const url = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(
      rawQuery.slice(0, 80)
    )}&l=brazilian&cc=BR`;
    const response = await fetch(url, { headers: STEAM_HEADERS, signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      res.status(502).json({ error: 'Falha ao consultar a API da Steam.' });
      return;
    }
    const payload = (await response.json()) as { items?: SteamSearchItem[] };
    const items = Array.isArray(payload.items) ? payload.items : [];

    const games: NormalizedSteamGame[] = items
      .filter((item) => item && typeof item.id === 'number' && typeof item.name === 'string')
      .slice(0, 30)
      .map((item) => {
        const finalCents = item.price?.final;
        const steamPriceBrl =
          typeof finalCents === 'number' && finalCents > 0 ? Number((finalCents / 100).toFixed(2)) : null;
        return {
          appid: item.id,
          id: `steam-${item.id}`,
          name: item.name.trim(),
          image: steamHeaderUrl(item.id),
          fallbackImage: item.tiny_image || null,
          categories: ['STEAM'],
          desc:
            steamPriceBrl !== null
              ? `Disponível na Steam por R$ ${steamPriceBrl.toFixed(2).replace('.', ',')}.`
              : 'Título oficial da Steam disponível via JA Games.',
          metascore: item.metascore ? String(item.metascore) : null,
          steamPriceBrl,
        };
      });

    searchCache.set(cacheKey, {
      expiresAt: Date.now() + 10 * 60 * 1000,
      data: games,
    });
    res.json({ games });
  } catch {
    res.status(502).json({ error: 'Não foi possível conectar à Steam agora.' });
  }
});

// Live Featured Steam Games (Top Sellers, New Releases, Specials)
app.get('/api/steam/featured', async (_req: Request, res: Response) => {
  if (featuredCache.entry && featuredCache.entry.expiresAt > Date.now()) {
    res.json({ games: featuredCache.entry.data });
    return;
  }

  try {
    const url = 'https://store.steampowered.com/api/featuredcategories/?l=brazilian&cc=BR';
    const response = await fetch(url, { headers: STEAM_HEADERS, signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      res.status(502).json({ error: 'Falha ao carregar destaques da Steam.' });
      return;
    }

    const payload = (await response.json()) as Record<
      string,
      { items?: Array<{ id: number; name: string; final_price?: number; header_image?: string; large_capsule_image?: string }> }
    >;

    const sections: Array<{ key: string; label: string }> = [
      { key: 'top_sellers', label: 'Mais vendidos' },
      { key: 'new_releases', label: 'Lançamentos' },
      { key: 'specials', label: 'Promoções' },
    ];

    const seen = new Set<number>();
    const games: NormalizedSteamGame[] = [];

    for (const { key, label } of sections) {
      const list = payload[key]?.items || [];
      for (const item of list) {
        if (!item || typeof item.id !== 'number' || !item.name || seen.has(item.id)) continue;
        seen.add(item.id);
        const steamPriceBrl =
          typeof item.final_price === 'number' && item.final_price > 0
            ? Number((item.final_price / 100).toFixed(2))
            : null;
        games.push({
          appid: item.id,
          id: `steam-${item.id}`,
          name: item.name.trim(),
          image: item.header_image || steamHeaderUrl(item.id),
          fallbackImage: item.large_capsule_image || null,
          categories: ['STEAM', label.toUpperCase()],
          desc:
            steamPriceBrl !== null
              ? `${label} na Steam (preço Steam: R$ ${steamPriceBrl.toFixed(2).replace('.', ',')}).`
              : `${label} na Steam.`,
          metascore: null,
          steamPriceBrl,
          section: label,
        });
      }
    }

    featuredCache.entry = {
      expiresAt: Date.now() + 15 * 60 * 1000,
      data: games.slice(0, 48),
    };
    res.json({ games: featuredCache.entry.data });
  } catch {
    res.status(502).json({ error: 'Não foi possível carregar os destaques da Steam.' });
  }
});

// Live Steam App Details (used when saving a Steam game into Firestore catalog)
app.get('/api/steam/details', async (req: Request, res: Response) => {
  const appid = Number(req.query.appid);
  if (!Number.isInteger(appid) || appid <= 0) {
    res.status(400).json({ error: 'AppID inválido.' });
    return;
  }

  const cached = detailsCache.get(appid);
  if (cached && cached.expiresAt > Date.now()) {
    res.json(cached.data);
    return;
  }

  try {
    const url = `https://store.steampowered.com/api/appdetails?appids=${appid}&l=brazilian&cc=BR`;
    const response = await fetch(url, { headers: STEAM_HEADERS, signal: AbortSignal.timeout(8000) });
    if (!response.ok) {
      res.status(502).json({ error: 'Falha ao buscar detalhes na Steam.' });
      return;
    }
    const payload = (await response.json()) as Record<
      string,
      {
        success?: boolean;
        data?: {
          short_description?: string;
          header_image?: string;
          genres?: Array<{ description?: string }>;
        };
      }
    >;
    const entry = payload[String(appid)];
    if (!entry?.success || !entry.data) {
      res.json({
        categories: ['STEAM'],
        desc: 'Jogo digital disponível na Steam via JA Games.',
        image: steamHeaderUrl(appid),
      });
      return;
    }

    const mappedCats = Array.from(
      new Set(
        (entry.data.genres || [])
          .map((g) => (g.description ? mapGenreToCategory(g.description) : ''))
          .filter(Boolean)
      )
    ).slice(0, 3);

    const data = {
      categories: mappedCats.length > 0 ? mappedCats : ['STEAM'],
      desc: cleanHtml(entry.data.short_description || 'Jogo digital disponível na Steam.').slice(0, 220),
      image: entry.data.header_image || steamHeaderUrl(appid),
    };

    detailsCache.set(appid, {
      expiresAt: Date.now() + 60 * 60 * 1000,
      data,
    });
    res.json(data);
  } catch {
    res.json({
      categories: ['STEAM'],
      desc: 'Jogo digital disponível na Steam via JA Games.',
      image: steamHeaderUrl(appid),
    });
  }
});

async function startServer() {
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JA Games server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
