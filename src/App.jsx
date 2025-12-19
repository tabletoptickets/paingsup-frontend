import { useState, useEffect } from 'react'

// --- CONSTANTS ---
const FACTION_DATA = [
  { group: "Imperium", factions: ["Adepta Sororitas", "Adeptus Custodes", "Adeptus Mechanicus", "Astra Militarum", "Grey Knights", "Imperial Agents", "Imperial Knights", "Space Marines"] },
  { group: "Chaos", factions: ["Chaos Daemons", "Chaos Knights", "Chaos Space Marines", "Death Guard", "Thousand Sons", "World Eaters"] },
  { group: "Xenos", factions: ["Aeldari", "Drukhari", "Genestealer Cults", "Leagues of Votann", "Necrons", "Orks", "T'au Empire", "Tyranids"] }
]

// ==========================================
// 1. EVENT DIRECTORY COMPONENT (HOME PAGE)
// ==========================================
function EventDirectory({ onSelectEvent }) {
  const [events, setEvents] = useState([])
  const [search, setSearch] = useState("")
  const [showCreate, setShowCreate] = useState(false)
  
  const [newEvt, setNewEvt] = useState({ title: "", start_date: "", end_date: "", location: "", rounds: 3 })

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await fetch('https://paingsup-backend.onrender.com/events')
      if (res.ok) setEvents(await res.json())
    } catch (e) { console.error(e) }
  }

  const handleCreate = async () => {
    if(!newEvt.title) return alert("Title required")
    const res = await fetch('https://paingsup-backend.onrender.com/events/create', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(newEvt)
    })
    if(res.ok) {
        setShowCreate(false)
        setNewEvt({ title: "", start_date: "", end_date: "", location: "", rounds: 3 }) 
        fetchEvents()
    }
  }

  const filteredEvents = events.filter(e => e.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-800">
      
      {/* BRANDING HEADER */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <img 
                    src="/logo.png" 
                    alt="PairingsUp Logo" 
                    className="h-10 w-auto object-contain" 
                    onError={(e) => {e.target.onerror = null; e.target.src="https://via.placeholder.com/40?text=P"}}
                />
                <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">Pairings<span className="text-orange-500">Up</span></h1>
            </div>
            <button 
                onClick={() => setShowCreate(true)} 
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg font-bold transition-all shadow-sm hover:shadow-md transform active:scale-95"
            >
                + Create Event
            </button>
          </div>
      </div>

      <div className="max-w-6xl mx-auto p-6">
        
        {/* Search Bar */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="w-full">
                <h2 className="text-lg font-bold text-slate-700 mb-1">Find Tournament</h2>
                <input 
                    type="text" 
                    placeholder="Search event name..." 
                    className="w-full bg-gray-50 border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>
        </div>

        {/* Create Modal */}
        {showCreate && (
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                <div className="bg-white p-8 rounded-xl max-w-md w-full shadow-2xl border border-gray-100 scale-100 transition-all">
                    <h2 className="text-2xl font-bold mb-6 text-slate-800 border-b pb-2">New Event</h2>
                    
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Event Title</label>
                    <input className="w-full bg-gray-50 border p-3 mb-4 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Grand Tournament 2026" value={newEvt.title} onChange={e=>setNewEvt({...newEvt, title: e.target.value})} />
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Start Date</label>
                            <input className="w-full bg-gray-50 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="date" value={newEvt.start_date} onChange={e=>setNewEvt({...newEvt, start_date: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">End Date</label>
                            <input className="w-full bg-gray-50 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="date" value={newEvt.end_date} onChange={e=>setNewEvt({...newEvt, end_date: e.target.value})} />
                        </div>
                    </div>

                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Location</label>
                    <input className="w-full bg-gray-50 border p-3 mb-4 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="City, Country" value={newEvt.location} onChange={e=>setNewEvt({...newEvt, location: e.target.value})} />
                    
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Rounds</label>
                    <input className="w-full bg-gray-50 border p-3 mb-8 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" type="number" placeholder="3" value={newEvt.rounds} onChange={e=>setNewEvt({...newEvt, rounds: parseInt(e.target.value)})} />
                    
                    <div className="flex justify-end gap-3">
                        <button onClick={() => setShowCreate(false)} className="text-slate-500 px-4 py-2 hover:bg-gray-100 rounded-lg font-medium transition-colors">Cancel</button>
                        <button onClick={handleCreate} className="bg-orange-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-orange-600 shadow-md transition-colors">Create Event</button>
                    </div>
                </div>
            </div>
        )}

        {/* Event Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map(evt => (
                <div key={evt.id} 
                     onClick={() => onSelectEvent(evt.id)}
                     className="bg-white rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-200 group">
                    <div className="h-32 bg-gradient-to-br from-blue-600 to-blue-800 p-5 relative">
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                            {evt.rounds} Rounds
                        </div>
                        <div className="absolute bottom-5 left-5">
                            <h3 className="text-white font-bold text-xl leading-tight group-hover:text-orange-200 transition-colors">{evt.title}</h3>
                        </div>
                    </div>
                    <div className="p-5">
                        <div className="flex items-center text-sm text-slate-600 mb-3">
                            <span className="w-6 text-center text-lg mr-2">📅</span> 
                            <span className="font-medium">{evt.start_date || "Date TBD"}</span>
                        </div>
                        <div className="flex items-center text-sm text-slate-600 mb-6">
                            <span className="w-6 text-center text-lg mr-2">📍</span>
                            <span className="font-medium">{evt.location || "Location TBD"}</span>
                        </div>
                        <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                            <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100">
                                {evt.player_count} Players
                            </span>
                            <span className="text-sm font-bold text-orange-500 group-hover:translate-x-1 transition-transform flex items-center">
                                Manage <span className="ml-1">→</span>
                            </span>
                        </div>
                    </div>
                </div>
            ))}
            {filteredEvents.length === 0 && (
                <div className="col-span-full text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                    <div className="text-6xl mb-4">🏆</div>
                    <p className="text-slate-500 text-xl font-medium">No events found.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  )
}

// ==========================================
// 2. EVENT DASHBOARD
// ==========================================
function EventDashboard({ eventId, onBack }) {
  const [activeTab, setActiveTab] = useState("overview")
  const [players, setPlayers] = useState([])
  const [pairings, setPairings] = useState([]) 
  const [roundNumber, setRoundNumber] = useState(0)
  const [viewRound, setViewRound] = useState(1) 
  
  const [expandedPlayer, setExpandedPlayer] = useState(null)
  
  const [eventInfo, setEventInfo] = useState({ title: "", start_date: "", end_date: "", location: "", details: "", rounds: 3 })
  const [adminForm, setAdminForm] = useState({ title: "", start_date: "", end_date: "", location: "", details: "", rounds: 3 })
  
  const [playerName, setPlayerName] = useState("")
  const [armyName, setArmyName] = useState("")
  const [matchScores, setMatchScores] = useState({}) 
  const [submittedMatches, setSubmittedMatches] = useState([]) 

  useEffect(() => { refreshAll() }, [eventId])
  
  useEffect(() => {
    if (roundNumber > 0) setViewRound(roundNumber);
  }, [roundNumber]);

  useEffect(() => {
    fetchPairings();
  }, [viewRound]);

  const refreshAll = () => {
    fetchEventInfo()
    fetchRoundInfo()
    fetchPlayers()
    fetchPairings() 
  }

  const fetchEventInfo = async () => {
    const res = await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/info`)
    if(res.ok) {
        const data = await res.json()
        setEventInfo(data)
        setAdminForm({...data, start_date: data.start_date || "", end_date: data.end_date || ""})
    }
  }
  const fetchRoundInfo = async () => {
    const res = await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/round`)
    if(res.ok) setRoundNumber((await res.json()).round)
  }
  const fetchPlayers = async () => {
    const res = await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/players`)
    if(res.ok) setPlayers(await res.json())
  }
  
  const fetchPairings = async () => {
    if (roundNumber === 0) return; 
    const r = viewRound || roundNumber;
    const res = await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/pairings?round_num=${r}`)
    if(res.ok) setPairings(await res.json())
  }

  // --- ACTIONS ---
  const handleUpdateEvent = async () => {
    await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/update`, {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(adminForm)
    })
    alert("Updated!")
    refreshAll()
    setActiveTab("overview")
  }

  const handleAddPlayer = async () => {
    if (!playerName || !armyName) return alert("Missing info")
    await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/players`, {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ name: playerName, army: armyName })
    })
    setPlayerName(""); setArmyName(""); fetchPlayers();
  }

  const handleToggleStatus = async (name, action) => {
    await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/players/status`, {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({ name, action })
    })
    fetchPlayers()
  }

  const handleStartRound = async () => {
    if (roundNumber >= eventInfo.rounds) return alert("Tournament Complete!")
    const res = await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/pairings/generate`, { method: 'POST' })
    if(res.ok) { 
        refreshAll(); 
        setMatchScores({}); 
        setSubmittedMatches([]); 
        setActiveTab("pairings"); 
    }
    else alert("Error: Submit all matches first")
  }

  const handleSubmitMatch = async (index, p1, p2) => {
    const scores = matchScores[index] || { p1: 0, p2: 0 }
    const s1 = scores.p1 || 0, s2 = scores.p2 || 0
    if (s1 < 0 || s1 > 100 || s2 < 0 || s2 > 100) return alert("Scores 0-100 only")
    
    let w = "Result: DRAW"
    if (s1 > s2) w = `Winner: ${p1}`; else if (s2 > s1) w = `Winner: ${p2}`
    if (!window.confirm(`${w}\n${p1}: ${s1}\n${p2}: ${s2}`)) return

    const res = await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/results`, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ player1_name: p1, player1_score: s1, player2_name: p2, player2_score: s2 })
    })
    
    if(res.ok) { 
        fetchPlayers(); 
        fetchPairings(); 
        setSubmittedMatches(prev => [...prev, index]) 
    }
  }

  const handleReset = async () => {
    if(!window.confirm("Delete ALL data for this event?")) return
    await fetch(`https://paingsup-backend.onrender.com/events/${eventId}/reset`, { method: 'POST' })
    refreshAll(); setMatchScores({}); setSubmittedMatches([]); setActiveTab("overview")
  }

  const formatDateTime = (iso) => {
    if(!iso || iso === "TBD") return "Date TBD"
    try { return new Date(iso).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute:'2-digit'}) }
    catch { return "Invalid Date" }
  }

  const allMatchesDone = pairings.length > 0 && pairings.every(p => (p.score1 !== undefined && p.score1 !== null));
  const isFinalRound = roundNumber >= eventInfo.rounds;
  const isComplete = isFinalRound && allMatchesDone;

  // --- SUB-RENDERERS ---
  const renderOverview = () => (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
      <h2 className="text-3xl font-bold mb-6 text-slate-800">{eventInfo.title}</h2>
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
            <h3 className="text-xs font-bold text-blue-500 uppercase tracking-wide mb-2">Schedule</h3>
            <p className="font-medium text-slate-700">Start: {formatDateTime(eventInfo.start_date)}</p>
            <p className="font-medium text-slate-700">End: {formatDateTime(eventInfo.end_date)}</p>
        </div>
        <div className="bg-orange-50 p-6 rounded-lg border border-orange-100">
            <h3 className="text-xs font-bold text-orange-500 uppercase tracking-wide mb-2">Location</h3>
            <p className="font-medium text-slate-800 mb-2">{eventInfo.location}</p>
            <a href={`http://googleusercontent.com/maps.google.com/?q=${eventInfo.location}`} target="_blank" className="text-orange-600 text-sm font-bold hover:underline flex items-center">
                View on Map →
            </a>
        </div>
      </div>
      <div className="prose text-slate-600 max-w-none">
        <p className="whitespace-pre-wrap">{eventInfo.details}</p>
      </div>
    </div>
  )

  const renderRoster = () => (
    <div className="space-y-6">
       {roundNumber === 0 && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-lg font-bold mb-4 text-slate-800">⊕ Add Player</h2>
          <div className="flex gap-3">
            <input className="flex-1 border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Player Name" value={playerName} onChange={e=>setPlayerName(e.target.value)} />
            <select className="flex-1 border-gray-300 border p-3 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none" value={armyName} onChange={e=>setArmyName(e.target.value)}>
              <option value="">Select Faction...</option>
              {FACTION_DATA.map(g => <optgroup key={g.group} label={g.group}>{g.factions.map(f=><option key={f} value={f}>{f}</option>)}</optgroup>)}
            </select>
            <button onClick={handleAddPlayer} className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg font-bold transition-colors">Add</button>
          </div>
        </div>
      )}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
            <span className="font-bold text-slate-700">Players ({players.length})</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase text-center mr-32 hidden sm:block">Penalty?<br/>(12mo)</span>
        </div>
        <ul className="divide-y divide-gray-100">
          {players.map((p, i) => (
            <li key={i} className={`p-4 flex justify-between items-center ${p.dropped ? 'opacity-50 bg-gray-50' : 'hover:bg-blue-50/30'}`}>
              <div>
                <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{p.name}</span>
                    {p.flagged && <span title="Flagged">⚠️</span>}
                    {p.dropped && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded font-bold">DROPPED</span>}
                </div>
                <div className="text-xs text-slate-500 uppercase font-medium">{p.army}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>handleToggleStatus(p.name, "flag")} className={`text-xs px-3 py-1 rounded border transition-colors ${p.flagged?'bg-yellow-100 border-yellow-200 text-yellow-800':'bg-white border-gray-200 text-gray-400 hover:border-gray-400'}`}>{p.flagged?"Flagged":"Flag"}</button>
                <button onClick={()=>handleToggleStatus(p.name, "checkin")} className={`text-xs font-bold px-4 py-1 rounded-full border transition-colors ${p.checked_in?'bg-green-100 border-green-200 text-green-700':'bg-white border-gray-200 text-slate-400 hover:border-blue-300 hover:text-blue-500'}`}>{p.checked_in?"CHECKED IN":"Check In"}</button>
                {!p.dropped && <button onClick={()=>{if(confirm("Drop?")) handleToggleStatus(p.name, "drop")}} className="text-xs font-bold text-red-400 hover:text-red-600 px-2">Drop</button>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )

  const renderPairings = () => {
    const isCurrentRound = viewRound === roundNumber;

    return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      
      {/* ROUND NAVIGATION HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
            <button 
                onClick={() => setViewRound(Math.max(1, viewRound - 1))}
                disabled={viewRound <= 1}
                className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent"
            >
                ←
            </button>
            <h2 className="text-xl font-bold text-slate-800">
                Round {viewRound} <span className="text-slate-400 text-sm font-normal">/ {roundNumber}</span>
            </h2>
            <button 
                onClick={() => setViewRound(Math.min(roundNumber, viewRound + 1))}
                disabled={viewRound >= roundNumber}
                className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent"
            >
                →
            </button>
        </div>

        {/* ACTION BUTTON LOGIC */}
        {players.length > 1 && isCurrentRound && (
            <>
            {isComplete ? (
                // 🏆 TOURNAMENT COMPLETE: SHOW 'SEE PLACINGS' BUTTON
                <button 
                    onClick={() => setActiveTab('placings')}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-md transition-all hover:-translate-y-px flex items-center gap-2"
                >
                    See Placings 🏆
                </button>
            ) : (
                // ⚔️ ONGOING: Show Start Next Round OR "Matches Pending" if final round
                <button onClick={handleStartRound} disabled={!allMatchesDone || isFinalRound}
                    className={`px-6 py-2 rounded-lg font-bold text-sm shadow-md transition-all ${(!allMatchesDone || isFinalRound) ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-orange-500 text-white hover:bg-orange-600 hover:translate-y-px"}`}>
                    {roundNumber === 0 ? "Start Round 1" : isFinalRound ? "Matches Pending..." : "Start Next Round"}
                </button>
            )}
            </>
        )}
      </div>

      {pairings.length === 0 ? <div className="text-center py-16 text-slate-400 bg-gray-50 rounded-lg border border-dashed border-gray-200">No matches found for this round.</div> : (
        <div className="space-y-4">
           {pairings.map((pair, index) => {
             const isHistoryMode = !isCurrentRound;
             
             // Check if backend provided scores (Persistence Check)
             const hasBackendScore = pair.score1 !== undefined && pair.score1 !== null;
             
             // isSub is true if: submitted in this session, OR in history mode, OR backend has record
             const isSub = submittedMatches.includes(index) || isHistoryMode || hasBackendScore;

             const p1Score = hasBackendScore ? pair.score1 : (matchScores[index]?.p1 || 0);
             const p2Score = hasBackendScore ? pair.score2 : (matchScores[index]?.p2 || 0);

             return (
             <div key={index} className={`border p-5 rounded-xl transition-all ${isSub ? 'bg-gray-50 border-gray-200' : 'bg-white border-blue-200 shadow-sm hover:shadow-md'}`}>
                <div className="flex justify-between mb-4 items-center">
                    <div>
                        <div className="font-bold text-blue-900 text-lg">{pair.player1}</div>
                        <div className="text-xs text-slate-500 font-bold uppercase">{pair.army1}</div>
                    </div>
                    <div className="text-gray-300 font-bold text-sm px-4">VS</div>
                    <div className="text-right">
                        <div className="font-bold text-orange-900 text-lg">{pair.player2}</div>
                        <div className="text-xs text-slate-500 font-bold uppercase">{pair.army2}</div>
                    </div>
                </div>
                
                {!isSub ? (
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                        <input type="number" min="0" max="100" className="w-16 p-2 border border-gray-300 rounded text-center font-mono font-bold text-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="-"
                            onChange={(e) => setMatchScores(prev=>({...prev, [index]: {...prev[index], p1: parseInt(e.target.value)||0}}))} />
                        <span className="flex-1 text-center text-xs font-bold text-gray-400 uppercase">Score</span>
                        {pair.player2 !== "BYE" ? (
                            <input type="number" min="0" max="100" className="w-16 p-2 border border-gray-300 rounded text-center font-mono font-bold text-lg focus:ring-2 focus:ring-orange-500 outline-none" placeholder="-"
                            onChange={(e) => setMatchScores(prev=>({...prev, [index]: {...prev[index], p2: parseInt(e.target.value)||0}}))} />
                        ) : <div className="w-16"></div>}
                        <button onClick={() => handleSubmitMatch(index, pair.player1, pair.player2)} className="ml-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-bold uppercase tracking-wide transition-colors">Submit</button>
                    </div>
                ) : (
                    <div className="flex justify-between items-center bg-green-50 p-3 rounded-lg border border-green-200 mt-2">
                        <div className="flex items-center gap-2">
                            <div className="bg-green-600 text-white rounded-full h-5 w-5 flex items-center justify-center text-[10px]">✓</div>
                            <span className="text-xs font-bold text-green-800 uppercase">
                                Result: {p1Score} - {p2Score}
                            </span>
                        </div>
                        {isCurrentRound && (
                            <button 
                                onClick={() => setSubmittedMatches(prev => prev.filter(i => i !== index))} 
                                className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline bg-white border border-blue-200 px-3 py-1 rounded shadow-sm"
                            >
                                Edit
                            </button>
                        )}
                    </div>
                )}
             </div>
           )})}
        </div>
      )}
    </div>
  )}

  const renderPlacings = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
             <div className="flex items-center gap-3">
                <h2 className="text-lg font-bold text-slate-700">{isComplete ? "🏆 FINAL STANDINGS" : "Current Standings"}</h2>
                <button 
                    onClick={() => window.location.href = `http://localhost:8000/events/${eventId}/export`}
                    className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded font-bold transition-colors flex items-center gap-1"
                >
                    <span>⭳</span> CSV
                </button>
            </div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                Click row for details
            </span>
        </div>
        <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-slate-500 border-b">
                <tr>
                    <th className="p-4 font-bold">Rank</th>
                    <th className="p-4 font-bold">Player</th>
                    <th className="p-4 font-bold">Record</th>
                    <th className="p-4 text-right font-bold">Total VP</th>
                    <th className="p-4 w-8"></th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {players.map((p, i) => (
                    <>
                    <tr key={i} onClick={() => setExpandedPlayer(expandedPlayer === i ? null : i)} className="hover:bg-blue-50/50 transition-colors cursor-pointer group">
                        <td className="p-4 font-bold text-slate-400">#{i + 1}</td>
                        <td className="p-4">
                            <div className="font-bold text-slate-800">{p.name}</div>
                            <div className="text-xs text-slate-500">{p.army}</div>
                        </td>
                        <td className="p-4 font-mono font-bold text-slate-700">
                            {p.wins}-{p.losses}-{p.draws}
                        </td>
                        <td className="p-4 text-right font-mono font-bold text-blue-700 text-lg">{p.total_vp}</td>
                        <td className="p-4 text-center text-slate-300 group-hover:text-blue-500">
                            {expandedPlayer === i ? '▲' : '▼'}
                        </td>
                    </tr>
                    
                    {expandedPlayer === i && (
                        <tr className="bg-slate-900 text-slate-300 animate-in fade-in slide-in-from-top-1">
                            <td colSpan="5" className="p-0">
                                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-700/50 shadow-inner">
                                    
                                    <div>
                                        <div className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wide">Match History</div>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {p.history?.map((h, k) => (
                                                <div key={k} className="flex items-center">
                                                    <span className={`font-mono text-lg font-bold ${
                                                        h.result === 'W' ? 'text-green-400' : 
                                                        h.result === 'L' ? 'text-red-400' : 'text-blue-400'
                                                    }`}>
                                                        {h.score}
                                                    </span>
                                                    {k < p.history.length - 1 && <span className="text-slate-600 mx-2">/</span>}
                                                </div>
                                            ))}
                                            {p.history?.length === 0 && <span className="text-slate-600 text-sm italic">No games played yet.</span>}
                                        </div>
                                        <div className="text-xs text-blue-400 font-bold uppercase tracking-wide cursor-pointer hover:text-blue-300 hover:underline">
                                            View List ↗
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-y-1 text-sm font-mono border-l border-slate-700 pl-6">
                                        <div className="text-slate-500 font-bold">WINS</div>
                                        <div className="text-right text-white font-bold">{p.wins}</div>
                                        <div className="text-slate-500 font-bold">BATTLE POINTS</div>
                                        <div className="text-right text-white font-bold">{p.total_vp}</div>
                                        <div className="col-span-2 h-px bg-slate-800 my-2"></div>
                                        <div className="text-slate-500">WINS SOS</div>
                                        <div className="text-right text-slate-300">{p.sos}</div>
                                        <div className="text-slate-500">BATTLE POINTS SOS</div>
                                        <div className="text-right text-slate-300">{p.bp_sos}</div>
                                        <div className="text-slate-500">WINS EXTENDED SOS</div>
                                        <div className="text-right text-slate-300">{p.ext_sos}</div>
                                        <div className="text-slate-500">BATTLE POINTS EXTENDED SOS</div>
                                        <div className="text-right text-slate-300">{p.ext_bp_sos}</div>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    )}
                    </>
                ))}
            </tbody>
        </table>
    </div>
  )

  const renderAdmin = () => (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold mb-6 text-slate-800">⚙️ Admin Settings</h2>
        <div className="space-y-4 mb-8">
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Event Title</label>
                <input className="w-full border-gray-300 border p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={adminForm.title} onChange={e=>setAdminForm({...adminForm, title: e.target.value})} />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Start</label>
                    <input type="datetime-local" className="w-full border-gray-300 border p-3 rounded-lg" value={adminForm.start_date} onChange={e=>setAdminForm({...adminForm, start_date: e.target.value})} />
                </div>
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">End</label>
                    <input type="datetime-local" className="w-full border-gray-300 border p-3 rounded-lg" value={adminForm.end_date} onChange={e=>setAdminForm({...adminForm, end_date: e.target.value})} />
                </div>
            </div>
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Location</label>
                <input className="w-full border-gray-300 border p-3 rounded-lg" value={adminForm.location} onChange={e=>setAdminForm({...adminForm, location: e.target.value})} />
            </div>
            <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Details</label>
                <textarea className="w-full border-gray-300 border p-3 rounded-lg h-32" value={adminForm.details} onChange={e=>setAdminForm({...adminForm, details: e.target.value})} />
            </div>
            <button onClick={handleUpdateEvent} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">Save Changes</button>
        </div>
        <div className="border-t pt-6">
            <h3 className="text-xs font-bold text-red-500 uppercase mb-2">Danger Zone</h3>
            <button onClick={handleReset} className="border border-red-200 text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-bold transition-colors">⚠️ Reset Event Data</button>
        </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-slate-800">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <button onClick={onBack} className="text-slate-400 hover:text-blue-600 text-sm font-bold uppercase tracking-wide flex items-center transition-colors">
                    <span className="text-xl mr-1">←</span> Directory
                </button>
                <div className="h-8 w-px bg-gray-200 mx-2"></div>
                <div>
                    <h1 className="text-lg font-bold leading-tight text-slate-800">{eventInfo.title}</h1>
                    <p className="text-xs text-orange-500 font-bold uppercase tracking-wide">Round {roundNumber}</p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                 <img src="/logo.png" className="h-8 opacity-20" alt="Logo" />
            </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex overflow-hidden mb-6">
            {['overview', 'roster', 'pairings', 'placings', 'admin'].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-4 text-xs md:text-sm font-bold uppercase tracking-wide transition-all ${
                        activeTab === tab 
                        ? 'text-orange-600 bg-orange-50 border-b-2 border-orange-500' 
                        : 'text-slate-500 hover:text-blue-600 hover:bg-gray-50'
                    }`}>
                    {tab}
                </button>
            ))}
        </div>

        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'roster' && renderRoster()}
            {activeTab === 'pairings' && renderPairings()}
            {activeTab === 'placings' && renderPlacings()}
            {activeTab === 'admin' && renderAdmin()}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [activeEventId, setActiveEventId] = useState(null)
  if (!activeEventId) {
    return <EventDirectory onSelectEvent={(id) => setActiveEventId(id)} />
  }
  return <EventDashboard eventId={activeEventId} onBack={() => setActiveEventId(null)} />
}
