import { useEffect, useState } from 'react';
import { Database, Download, Pencil, Plus, Search, Trash2, X } from 'lucide-react';
import { STORE_DEFAULTS } from '../data/gamesCatalog';
import {
  fetchSteamDetails,
  searchSteamGames,
  SteamCatalogGame,
} from '../lib/steamApi';
import {
  deleteGameFromFirestore,
  fetchAllGameRequestsForAdmin,
  fetchAllOrdersForAdmin,
  saveStoreConfig,
  seedFullCatalogToFirestore,
  updateGameRequestStatus,
  updateOrderStatus,
  upsertGameInFirestore,
} from '../lib/storeService';
import {
  formatBRL,
  GameItem,
  GameRequestRecord,
  GameRequestStatus,
  OrderRecord,
  OrderStatus,
  StoreConfig,
} from '../types/store';

interface AdminModalProps {
  open: boolean;
  onClose: () => void;
  games: GameItem[];
  fromDatabase: boolean;
  config: StoreConfig;
  onCatalogChanged: () => Promise<void>;
}

type AdminTab = 'catalog' | 'steam' | 'requests' | 'orders' | 'settings';

export function AdminModal({
  open,
  onClose,
  games,
  fromDatabase,
  config,
  onCatalogChanged,
}: AdminModalProps) {
  const [tab, setTab] = useState<AdminTab>('catalog');
  const [seeding, setSeeding] = useState(false);
  const [seedProgress, setSeedProgress] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Game editor state
  const [searchTerm, setSearchTerm] = useState('');
  const [editing, setEditing] = useState<GameItem | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState('');
  const [formCategories, setFormCategories] = useState('AÇÃO');
  const [formDesc, setFormDesc] = useState('Ação, combate e aventura.');
  const [formImage, setFormImage] = useState('');
  const [formPrice, setFormPrice] = useState(String(STORE_DEFAULTS.gamePrice));
  const [formAvailable, setFormAvailable] = useState(true);
  const [savingGame, setSavingGame] = useState(false);

  // Orders state
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Support game requests state
  const [requests, setRequests] = useState<GameRequestRecord[]>([]);
  const [loadingRequests, setLoadingRequests] = useState(false);

  // Settings state
  const [cfgBrand, setCfgBrand] = useState(config.brandName);
  const [cfgWhatsapp, setCfgWhatsapp] = useState(config.whatsapp);
  const [cfgWhatsappDisplay, setCfgWhatsappDisplay] = useState(config.whatsappDisplay);
  const [cfgPrice, setCfgPrice] = useState(String(config.gamePrice));
  const [savingCfg, setSavingCfg] = useState(false);

  // Steam import state
  const [steamQuery, setSteamQuery] = useState('');
  const [steamResults, setSteamResults] = useState<SteamCatalogGame[]>([]);
  const [steamSearching, setSteamSearching] = useState(false);
  const [importingId, setImportingId] = useState<number | null>(null);

  useEffect(() => {
    setCfgBrand(config.brandName);
    setCfgWhatsapp(config.whatsapp);
    setCfgWhatsappDisplay(config.whatsappDisplay);
    setCfgPrice(String(config.gamePrice));
  }, [config]);

  useEffect(() => {
    if (!open || tab !== 'orders') return;
    let active = true;
    setLoadingOrders(true);
    fetchAllOrdersForAdmin()
      .then((list) => {
        if (active) setOrders(list);
      })
      .catch(() => {
        if (active) setErrorMsg('Erro ao carregar pedidos do banco.');
      })
      .finally(() => {
        if (active) setLoadingOrders(false);
      });
    return () => {
      active = false;
    };
  }, [open, tab]);

  useEffect(() => {
    if (!open || tab !== 'requests') return;
    let active = true;
    setLoadingRequests(true);
    fetchAllGameRequestsForAdmin()
      .then((list) => {
        if (active) setRequests(list);
      })
      .catch(() => {
        if (active) setErrorMsg('Erro ao carregar solicitações de jogos.');
      })
      .finally(() => {
        if (active) setLoadingRequests(false);
      });
    return () => {
      active = false;
    };
  }, [open, tab]);

  if (!open) return null;

  const notify = (msg: string) => {
    setErrorMsg(null);
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleSeed = async () => {
    setSeeding(true);
    setErrorMsg(null);
    setSeedProgress('Preparando gravação...');
    try {
      const count = await seedFullCatalogToFirestore((done, total) => {
        setSeedProgress(`Salvando ${done} de ${total} jogos...`);
      });
      await onCatalogChanged();
      notify(`${count} jogos foram salvos no banco de dados Firestore.`);
    } catch {
      setErrorMsg('Erro ao sincronizar catálogo no Firestore. Verifique suas permissões de administrador.');
    } finally {
      setSeeding(false);
      setSeedProgress('');
    }
  };

  const startNewGame = () => {
    setEditing(null);
    setFormName('');
    setFormCategories('AÇÃO');
    setFormDesc('Ação, combate e aventura.');
    setFormImage('');
    setFormPrice(String(config.gamePrice));
    setFormAvailable(true);
    setShowForm(true);
  };

  const startEditGame = (game: GameItem) => {
    setEditing(game);
    setFormName(game.name);
    setFormCategories(game.categories.join(', '));
    setFormDesc(game.desc);
    setFormImage(game.image || '');
    setFormPrice(String(game.price));
    setFormAvailable(game.available);
    setShowForm(true);
  };

  const handleSaveGame = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;
    setSavingGame(true);
    setErrorMsg(null);
    try {
      const cats = formCategories
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean)
        .slice(0, 5);
      await upsertGameInFirestore(
        {
          id: editing?.id,
          name: formName.trim(),
          categories: cats.length ? cats : ['AÇÃO'],
          desc: formDesc.trim() || 'Jogo digital disponível no catálogo.',
          image: formImage.trim() || null,
          price: Number(formPrice.replace(',', '.')) || config.gamePrice,
          available: formAvailable,
          order: editing ? editing.order : games.length,
        },
        Boolean(editing)
      );
      await onCatalogChanged();
      setShowForm(false);
      notify(editing ? 'Jogo atualizado no banco de dados.' : 'Novo jogo adicionado ao catálogo.');
    } catch {
      setErrorMsg('Erro ao salvar o jogo. Certifique-se de que o catálogo inicial já foi sincronizado.');
    } finally {
      setSavingGame(false);
    }
  };

  const handleDeleteGame = async (game: GameItem) => {
    setErrorMsg(null);
    try {
      await deleteGameFromFirestore(game.id);
      await onCatalogChanged();
      notify(`"${game.name}" removido do banco de dados.`);
    } catch {
      setErrorMsg('Erro ao remover o jogo do banco.');
    }
  };

  const handleOrderStatus = async (orderId: string, status: OrderStatus) => {
    setErrorMsg(null);
    try {
      await updateOrderStatus(orderId, status);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
      notify(`Status do pedido atualizado para ${status}.`);
    } catch {
      setErrorMsg('Não foi possível atualizar o status do pedido.');
    }
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingCfg(true);
    setErrorMsg(null);
    try {
      await saveStoreConfig({
        brandName: cfgBrand,
        whatsapp: cfgWhatsapp,
        whatsappDisplay: cfgWhatsappDisplay,
        gamePrice: Number(cfgPrice.replace(',', '.')) || STORE_DEFAULTS.gamePrice,
        totalGames: games.length,
        catalogSeeded: fromDatabase,
      });
      await onCatalogChanged();
      notify('Configurações da loja salvas no banco.');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erro ao salvar configurações.');
    } finally {
      setSavingCfg(false);
    }
  };

  const handleSteamSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (steamQuery.trim().length < 2) return;
    setSteamSearching(true);
    setErrorMsg(null);
    try {
      const results = await searchSteamGames(steamQuery);
      setSteamResults(results);
      if (results.length === 0) {
        setErrorMsg('Nenhum jogo encontrado na Steam para essa busca.');
      }
    } catch {
      setErrorMsg('Não foi possível consultar a Steam agora.');
    } finally {
      setSteamSearching(false);
    }
  };

  const handleImportSteamGame = async (steamGame: SteamCatalogGame) => {
    setImportingId(steamGame.appid);
    setErrorMsg(null);
    try {
      const existing = games.find((g) => g.id === steamGame.id);
      const details = await fetchSteamDetails(steamGame.appid);
      await upsertGameInFirestore(
        {
          id: steamGame.id,
          name: steamGame.name,
          categories: details.categories,
          desc: details.desc || steamGame.desc,
          image: details.image || steamGame.image,
          price: config.gamePrice,
          available: true,
          order: existing ? existing.order : games.length,
        },
        Boolean(existing)
      );
      await onCatalogChanged();
      notify(`"${steamGame.name}" salvo no banco com capa oficial da Steam.`);
    } catch {
      setErrorMsg('Erro ao salvar o jogo da Steam no Firestore.');
    } finally {
      setImportingId(null);
    }
  };

  const handleRequestStatus = async (requestId: string, status: GameRequestStatus) => {
    setErrorMsg(null);
    try {
      await updateGameRequestStatus(requestId, status);
      setRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status } : r)));
      notify(`Status da solicitação atualizado para ${status}.`);
    } catch {
      setErrorMsg('Não foi possível atualizar o status da solicitação.');
    }
  };

  const filteredGames = games
    .filter((g) => g.name.toLowerCase().includes(searchTerm.trim().toLowerCase()))
    .slice(0, 40);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Painel Administrativo">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#080d14] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] text-[#74ff00]">ADMINISTRAÇÃO</p>
            <h2 className="font-display text-xl font-bold text-[#f5f7fb]">Painel JA Games</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#f5f7fb] hover:border-[#74ff00]/50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] bg-[#060a10] px-6 py-2.5">
          {([
            ['catalog', `Catálogo (${games.length})`],
            ['steam', 'Importar da Steam'],
            ['requests', 'Solicitações'],
            ['orders', 'Pedidos'],
            ['settings', 'Configurações'],
          ] as [AdminTab, string][]).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                tab === key
                  ? 'bg-[#74ff00] text-[#071000]'
                  : 'text-[#98a2b3] hover:bg-white/[0.06] hover:text-[#f5f7fb]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {feedback && (
            <div className="mb-4 rounded-xl border border-[#74ff00]/30 bg-[#74ff00]/10 px-4 py-2.5 text-xs font-medium text-[#cfff9e]">
              {feedback}
            </div>
          )}
          {errorMsg && (
            <div className="mb-4 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-300">
              {errorMsg}
            </div>
          )}

          {tab === 'catalog' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#0b1018] p-4">
                <div>
                  <p className="text-sm font-semibold text-[#f5f7fb]">
                    {fromDatabase
                      ? 'Catálogo sincronizado com o banco Firestore'
                      : 'Catálogo ainda não gravado no banco Firestore'}
                  </p>
                  <p className="mt-0.5 text-xs text-[#98a2b3]">
                    {fromDatabase
                      ? `${games.length} jogos salvos na coleção /games.`
                      : 'Clique ao lado para gravar todos os 455 jogos originais da JA Games no banco de dados.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={seeding}
                    onClick={handleSeed}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#74ff00]/40 bg-[#74ff00]/10 px-4 py-2 text-xs font-bold text-[#74ff00] transition-colors hover:bg-[#74ff00]/20 disabled:opacity-50"
                  >
                    <Database className="h-3.5 w-3.5" />
                    {seeding ? seedProgress : fromDatabase ? 'Restaurar 455 jogos' : 'Salvar 455 jogos no banco'}
                  </button>
                  <button
                    type="button"
                    onClick={startNewGame}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#74ff00] px-4 py-2 text-xs font-bold text-[#071000] hover:bg-[#8cff32]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Novo jogo
                  </button>
                </div>
              </div>

              {showForm && (
                <form
                  onSubmit={handleSaveGame}
                  className="grid gap-3 rounded-xl border border-[#74ff00]/25 bg-[#0b1018] p-4 sm:grid-cols-2"
                >
                  <div className="sm:col-span-2 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#f5f7fb]">
                      {editing ? `Editar: ${editing.name}` : 'Adicionar novo jogo'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="cursor-pointer text-xs text-[#98a2b3] hover:text-[#f5f7fb]"
                    >
                      Cancelar
                    </button>
                  </div>
                  <input
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Nome do jogo"
                    className="rounded-lg border border-white/10 bg-[#05070b] px-3 py-2 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                  />
                  <input
                    value={formCategories}
                    onChange={(e) => setFormCategories(e.target.value)}
                    placeholder="Categorias separadas por vírgula"
                    className="rounded-lg border border-white/10 bg-[#05070b] px-3 py-2 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                  />
                  <input
                    value={formDesc}
                    onChange={(e) => setFormDesc(e.target.value)}
                    placeholder="Descrição curta"
                    className="rounded-lg border border-white/10 bg-[#05070b] px-3 py-2 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60 sm:col-span-2"
                  />
                  <input
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                    placeholder="URL da capa (https://...)"
                    className="rounded-lg border border-white/10 bg-[#05070b] px-3 py-2 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                  />
                  <div className="flex items-center gap-3">
                    <input
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                      placeholder="29.99"
                      className="w-28 rounded-lg border border-white/10 bg-[#05070b] px-3 py-2 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                    />
                    <label className="flex items-center gap-2 text-xs text-[#c4cad4]">
                      <input
                        type="checkbox"
                        checked={formAvailable}
                        onChange={(e) => setFormAvailable(e.target.checked)}
                        className="accent-[#74ff00]"
                      />
                      Disponível
                    </label>
                  </div>
                  <div className="sm:col-span-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={savingGame}
                      className="cursor-pointer rounded-xl bg-[#74ff00] px-5 py-2 text-xs font-bold text-[#071000] hover:bg-[#8cff32] disabled:opacity-50"
                    >
                      {savingGame ? 'Salvando...' : 'Salvar jogo'}
                    </button>
                  </div>
                </form>
              )}

              <div>
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filtrar jogos para editar..."
                  className="mb-3 w-full rounded-xl border border-white/10 bg-[#0b1018] px-4 py-2.5 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                />
                <div className="divide-y divide-white/[0.06] rounded-xl border border-white/[0.08] bg-[#0b1018]">
                  {filteredGames.map((game) => (
                    <div key={game.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#f5f7fb]">
                          {game.name}{' '}
                          {!game.available && (
                            <span className="ml-1 text-xs font-normal text-amber-300">(oculto)</span>
                          )}
                        </p>
                        <p className="tabular-nums text-[11px] text-[#98a2b3]">
                          {game.categories.join(' · ')} · {formatBRL(game.price)}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEditGame(game)}
                          aria-label={`Editar ${game.name}`}
                          className="cursor-pointer rounded-lg border border-white/10 p-1.5 text-[#c4cad4] hover:border-[#74ff00]/50 hover:text-[#74ff00]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        {fromDatabase && (
                          <button
                            type="button"
                            onClick={() => handleDeleteGame(game)}
                            aria-label={`Excluir ${game.name}`}
                            className="cursor-pointer rounded-lg border border-white/10 p-1.5 text-red-400 hover:border-red-400/50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'steam' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-white/[0.08] bg-[#0b1018] p-4">
                <p className="text-sm font-semibold text-[#f5f7fb]">
                  Buscar e importar qualquer jogo da Steam
                </p>
                <p className="mt-0.5 text-xs text-[#98a2b3]">
                  Pesquise pelo nome oficial. O jogo é importado com capa HD da Steam, gêneros e descrição em português.
                </p>
                <form onSubmit={handleSteamSearch} className="mt-3 flex flex-col gap-2 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />
                    <input
                      value={steamQuery}
                      onChange={(e) => setSteamQuery(e.target.value)}
                      placeholder="Ex: Elden Ring, Baldur's Gate 3, Black Myth Wukong..."
                      className="w-full rounded-xl border border-white/10 bg-[#05070b] py-2.5 pl-9 pr-3 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={steamSearching}
                    className="cursor-pointer rounded-xl bg-[#74ff00] px-5 py-2.5 text-xs font-bold text-[#071000] hover:bg-[#8cff32] disabled:opacity-50"
                  >
                    {steamSearching ? 'Buscando...' : 'Buscar na Steam'}
                  </button>
                </form>
              </div>

              {steamResults.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {steamResults.map((item) => {
                    const alreadySaved = games.some(
                      (g) => g.id === item.id || g.name.toLowerCase() === item.name.toLowerCase()
                    );
                    return (
                      <div
                        key={item.appid}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0b1018] p-2.5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-14 w-24 shrink-0 rounded-lg bg-[#05070b] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[#f5f7fb]">{item.name}</p>
                          <p className="tabular-nums text-[11px] text-[#98a2b3]">
                            AppID {item.appid}
                            {item.steamPriceBrl !== null ? ` · Steam ${formatBRL(item.steamPriceBrl)}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={importingId === item.appid}
                          onClick={() => handleImportSteamGame(item)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-[#74ff00] px-3 py-1.5 text-xs font-bold text-[#071000] hover:bg-[#8cff32] disabled:opacity-50"
                        >
                          <Download className="h-3.5 w-3.5" />
                          {importingId === item.appid ? '...' : alreadySaved ? 'Atualizar' : 'Salvar'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {tab === 'requests' && (
            <div className="space-y-3">
              {loadingRequests ? (
                <p className="py-10 text-center text-sm text-[#98a2b3]">Carregando solicitações...</p>
              ) : requests.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#98a2b3]">
                  Nenhuma solicitação de jogo recebida ainda.
                </p>
              ) : (
                requests.map((req) => (
                  <div key={req.id} className="rounded-xl border border-white/[0.08] bg-[#0b1018] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#f5f7fb]">{req.gameName}</p>
                        <p className="tabular-nums text-xs text-[#98a2b3]">
                          {req.customerName} · {req.platform} ·{' '}
                          {new Date(req.createdAtMs).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <select
                        value={req.status}
                        onChange={(e) => handleRequestStatus(req.id, e.target.value as GameRequestStatus)}
                        className="rounded-lg border border-white/15 bg-[#05070b] px-3 py-1.5 text-xs font-semibold text-[#f5f7fb] outline-none focus:border-[#74ff00]"
                      >
                        <option value="aberto">Aberto</option>
                        <option value="respondido">Respondido</option>
                        <option value="concluido">Concluído</option>
                      </select>
                    </div>
                    {req.notes && (
                      <p className="mt-2 text-xs leading-relaxed text-[#c4cad4]">{req.notes}</p>
                    )}
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'orders' && (
            <div className="space-y-3">
              {loadingOrders ? (
                <p className="py-10 text-center text-sm text-[#98a2b3]">Carregando pedidos...</p>
              ) : orders.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#98a2b3]">Nenhum pedido registrado ainda.</p>
              ) : (
                orders.map((ord) => (
                  <div key={ord.id} className="rounded-xl border border-white/[0.08] bg-[#0b1018] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[#f5f7fb]">
                          #{ord.id.slice(-6).toUpperCase()} · {ord.customerName}
                        </p>
                        <p className="tabular-nums text-xs text-[#98a2b3]">
                          {ord.totalQty} jogos · {formatBRL(ord.totalValue)}
                          {ord.paymentMethod ? ` · ${ord.paymentMethod.toUpperCase()}` : ''} ·{' '}
                          {new Date(ord.createdAtMs).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <select
                        value={ord.status}
                        onChange={(e) => handleOrderStatus(ord.id, e.target.value as OrderStatus)}
                        className="rounded-lg border border-white/15 bg-[#05070b] px-3 py-1.5 text-xs font-semibold text-[#f5f7fb] outline-none focus:border-[#74ff00]"
                      >
                        <option value="pendente">Pendente</option>
                        <option value="confirmado">Confirmado</option>
                        <option value="entregue">Entregue</option>
                        <option value="cancelado">Cancelado</option>
                      </select>
                    </div>
                    <pre className="mt-2 whitespace-pre-wrap font-sans text-xs text-[#c4cad4]">
                      {ord.itemsSummary}
                    </pre>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'settings' && (
            <form onSubmit={handleSaveConfig} className="max-w-lg space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#c4cad4]">Nome da loja</label>
                <input
                  value={cfgBrand}
                  onChange={(e) => setCfgBrand(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#0b1018] px-3.5 py-2.5 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#c4cad4]">
                  WhatsApp (apenas dígitos com DDI)
                </label>
                <input
                  value={cfgWhatsapp}
                  onChange={(e) => setCfgWhatsapp(e.target.value)}
                  placeholder="5563992679286"
                  className="w-full rounded-xl border border-white/10 bg-[#0b1018] px-3.5 py-2.5 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#c4cad4]">
                  WhatsApp formatado para exibição
                </label>
                <input
                  value={cfgWhatsappDisplay}
                  onChange={(e) => setCfgWhatsappDisplay(e.target.value)}
                  placeholder="(63) 99267-9286"
                  className="w-full rounded-xl border border-white/10 bg-[#0b1018] px-3.5 py-2.5 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#c4cad4]">Preço padrão (R$)</label>
                <input
                  value={cfgPrice}
                  onChange={(e) => setCfgPrice(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-[#0b1018] px-3.5 py-2.5 text-sm text-[#f5f7fb] outline-none focus:border-[#74ff00]/60"
                />
              </div>

              <button
                type="submit"
                disabled={savingCfg}
                className="cursor-pointer rounded-xl bg-[#74ff00] px-5 py-2.5 text-sm font-bold text-[#071000] hover:bg-[#8cff32] disabled:opacity-50"
              >
                {savingCfg ? 'Salvando...' : 'Salvar configurações'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
