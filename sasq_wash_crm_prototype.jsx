export default function SasqWashCRM() {
  const garages = [
    { id: 1, name: 'Garage ABC', city: 'Montréal', status: 'À relancer', x: 42, y: 55, contact: 'Jean Tremblay', phone: '514-555-1234', next: 'Aujourd’hui 15:00' },
    { id: 2, name: 'Auto Laval', city: 'Laval', status: 'Client', x: 36, y: 46, contact: 'Sophie Martin', phone: '450-555-2100', next: 'Demain 09:00' },
    { id: 3, name: 'Pneu Rapide', city: 'Longueuil', status: 'Prospect', x: 48, y: 64, contact: 'Marc Lefebvre', phone: '438-555-3322', next: 'Vendredi 10:30' },
    { id: 4, name: 'Carrosserie Expert', city: 'Québec', status: 'Visite', x: 72, y: 38, contact: 'Michel Dubois', phone: '418-555-7878', next: 'Lundi 08:30' },
    { id: 5, name: 'Garage Centre', city: 'Trois-Rivières', status: 'À appeler', x: 58, y: 44, contact: 'Julie Moreau', phone: '819-555-4411', next: 'Aujourd’hui 17:00' },
  ];

  const employees = [
    { id: 1, name: 'Marc', state: 'En ligne' },
    { id: 2, name: 'Sophie', state: 'En route' },
    { id: 3, name: 'Kevin', state: 'Disponible' },
    { id: 4, name: 'Julie', state: 'En visite' },
  ];

  const notifications = [
    { id: 1, text: 'Rappel: Garage ABC dans 30 min' },
    { id: 2, text: 'Kevin a ajouté 3 pins aujourd’hui' },
    { id: 3, text: 'Nouvelle relance requise: Pneu Rapide' },
  ];

  const [selected, setSelected] = React.useState(garages[0]);
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('Tous');
  const [notes, setNotes] = React.useState({
    1: 'Client intéressé par une démo complète.',
    2: 'Déjà client, suivi mensuel.',
    3: 'Prospect chaud.',
    4: 'Soumission envoyée.',
    5: 'Appel à faire avant fin de journée.',
  });

  const filtered = garages.filter((g) => {
    const matchesSearch = (g.name + ' ' + g.city + ' ' + g.contact).toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'Tous' ? true : g.status === filter;
    return matchesSearch && matchesFilter;
  });

  const statusColor = (status) => {
    switch (status) {
      case 'Client': return 'bg-green-500/20 text-green-300 border-green-400/40';
      case 'À relancer': return 'bg-orange-500/20 text-orange-300 border-orange-400/40';
      case 'À appeler': return 'bg-yellow-500/20 text-yellow-300 border-yellow-400/40';
      case 'Visite': return 'bg-blue-500/20 text-blue-300 border-blue-400/40';
      default: return 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/40';
    }
  };

  const pinColor = (status) => {
    switch (status) {
      case 'Client': return 'bg-green-400';
      case 'À relancer': return 'bg-orange-400';
      case 'À appeler': return 'bg-yellow-400';
      case 'Visite': return 'bg-blue-400';
      default: return 'bg-fuchsia-400';
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-4 md:p-6">
      <div className="mx-auto max-w-7xl rounded-3xl border border-fuchsia-500/30 bg-gradient-to-br from-[#12031f] via-[#1b0735] to-black shadow-2xl shadow-fuchsia-900/30 overflow-hidden">
        <div className="border-b border-fuchsia-500/20 px-4 md:px-6 py-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-fuchsia-600/20 border border-fuchsia-400/30 flex items-center justify-center text-2xl">🦍</div>
            <div>
              <div className="text-2xl md:text-3xl font-black tracking-wide text-fuchsia-300">SASQ-WASH CRM</div>
              <div className="text-sm text-fuchsia-100/70">Carte partagée • rappels • équipe synchronisée</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher garage, ville, contact..."
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 outline-none focus:border-fuchsia-400 min-w-[250px]"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 outline-none"
            >
              <option>Tous</option>
              <option>Prospect</option>
              <option>À appeler</option>
              <option>À relancer</option>
              <option>Visite</option>
              <option>Client</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr_340px] gap-0">
          <aside className="border-r border-fuchsia-500/20 p-4 md:p-5 bg-black/20">
            <button className="w-full rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-500 transition px-4 py-3 font-bold shadow-lg shadow-fuchsia-900/40">
              + Ajouter un pin / client
            </button>

            <div className="mt-5 space-y-3">
              <div className="text-sm uppercase tracking-[0.2em] text-fuchsia-200/60">Équipe</div>
              {employees.map((e) => (
                <div key={e.id} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{e.name}</div>
                    <div className="text-sm text-white/60">{e.state}</div>
                  </div>
                  <div className="h-3 w-3 rounded-full bg-green-400 shadow shadow-green-400" />
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="text-sm uppercase tracking-[0.2em] text-fuchsia-200/60 mb-3">Garages visibles</div>
              <div className="space-y-2 max-h-[420px] overflow-auto pr-1">
                {filtered.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setSelected(g)}
                    className={`w-full text-left rounded-2xl px-4 py-3 border transition ${selected.id === g.id ? 'border-fuchsia-400 bg-fuchsia-500/10' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                  >
                    <div className="font-semibold">{g.name}</div>
                    <div className="text-sm text-white/60">{g.city}</div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <main className="p-4 md:p-5">
            <div className="rounded-[28px] border border-fuchsia-500/20 bg-gradient-to-br from-fuchsia-950/50 to-slate-950/60 p-3 md:p-4">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <div className="text-lg font-bold">Carte des clients</div>
                  <div className="text-sm text-white/60">Prototype visuel fonctionnel</div>
                </div>
                <div className="text-xs md:text-sm rounded-full px-3 py-1 border border-green-400/30 bg-green-500/10 text-green-300">Synchronisé en temps réel</div>
              </div>

              <div className="relative h-[520px] rounded-[24px] overflow-hidden border border-white/10 bg-[radial-gradient(circle_at_center,_rgba(168,85,247,0.25),_transparent_30%),linear-gradient(180deg,#0f172a,#09090b)]">
                <div className="absolute inset-0 opacity-25" style={{backgroundImage:'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize:'36px 36px'}} />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_60%,rgba(99,102,241,0.25),transparent_20%),radial-gradient(circle_at_55%_45%,rgba(236,72,153,0.25),transparent_24%),radial-gradient(circle_at_70%_30%,rgba(168,85,247,0.28),transparent_22%)]" />

                <div className="absolute left-[22%] top-[57%] text-white/80 font-bold text-3xl">Montréal</div>
                <div className="absolute left-[12%] top-[44%] text-white/60 font-semibold text-xl">Laval</div>
                <div className="absolute left-[55%] top-[38%] text-white/60 font-semibold text-xl">Trois-Rivières</div>
                <div className="absolute left-[73%] top-[24%] text-white/60 font-semibold text-xl">Québec</div>
                <div className="absolute left-[68%] top-[62%] text-white/60 font-semibold text-xl">Sherbrooke</div>

                {filtered.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setSelected(g)}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${g.x}%`, top: `${g.y}%` }}
                  >
                    <div className={`h-6 w-6 rounded-full ${pinColor(g.status)} ring-4 ring-white/20 shadow-2xl`} />
                    <div className="mx-auto mt-1 h-4 w-4 rotate-45 rounded-sm bg-white/20" />
                  </button>
                ))}

                <div className="absolute left-6 bottom-6 w-[330px] rounded-[24px] border border-fuchsia-400/30 bg-black/60 backdrop-blur-md p-4 shadow-2xl shadow-fuchsia-950/40">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-2xl font-black text-fuchsia-200">{selected.name}</div>
                      <div className="text-white/70">{selected.city}, QC</div>
                    </div>
                    <span className={`rounded-full border px-3 py-1 text-sm font-semibold ${statusColor(selected.status)}`}>{selected.status}</span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm">
                    <div><span className="text-white/50">Contact:</span> {selected.contact}</div>
                    <div><span className="text-white/50">Téléphone:</span> {selected.phone}</div>
                    <div><span className="text-white/50">Prochaine relance:</span> {selected.next}</div>
                  </div>

                  <textarea
                    value={notes[selected.id] || ''}
                    onChange={(e) => setNotes({ ...notes, [selected.id]: e.target.value })}
                    className="mt-4 h-24 w-full rounded-2xl bg-white/5 border border-white/10 p-3 text-sm outline-none focus:border-fuchsia-400"
                  />

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <button className="rounded-xl bg-fuchsia-600/90 px-3 py-2 text-sm font-semibold">Appeler</button>
                    <button className="rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold">Rappel</button>
                    <button className="rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold">Itinéraire</button>
                  </div>
                </div>
              </div>
            </div>
          </main>

          <aside className="border-l border-fuchsia-500/20 p-4 md:p-5 bg-black/20">
            <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="text-xl font-bold">Notifications</div>
              <div className="mt-4 space-y-3">
                {notifications.map((n) => (
                  <div key={n.id} className="rounded-2xl border border-fuchsia-400/20 bg-fuchsia-500/10 px-4 py-3">
                    {n.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-[24px] border border-white/10 bg-white/5 p-4">
              <div className="text-xl font-bold">Rappels du jour</div>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2"><span>Garage ABC</span><span>10:00</span></div>
                <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2"><span>Auto Laval</span><span>14:00</span></div>
                <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2"><span>Pneu Rapide</span><span>16:30</span></div>
              </div>
              <button className="mt-4 w-full rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-500 transition px-4 py-3 font-bold">+ Nouvelle relance</button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                <div className="text-white/60 text-sm">Clients</div>
                <div className="text-3xl font-black mt-1">76</div>
              </div>
              <div className="rounded-[20px] border border-white/10 bg-white/5 p-4">
                <div className="text-white/60 text-sm">Relances</div>
                <div className="text-3xl font-black mt-1">12</div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
