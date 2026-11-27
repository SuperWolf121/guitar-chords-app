        </div>
      )}

      {/* ── FILTERS (collapsible list) ── */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: showFilters ? 10 : 0 }}>
          <button onClick={() => setShowFilters(v => !v)} style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "7px 13px", borderRadius: 20,
            border: "1px solid #242424", background: "transparent",
            color: "#777", fontSize: 12, cursor: "pointer",
          }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="12" y1="18" x2="12" y2="18"/></svg>
            Filtry
            {activeFilterCount > 0 && (
              <span style={{ background: accent, color: "#000", borderRadius: "50%", width: 16, height: 16, fontSize: 10, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{activeFilterCount}</span>
            )}
          </button>
          <span style={{ marginLeft: "auto", fontSize: 11, color: "#444" }}>{displaySongs.length} písní</span>
        </div>

        {showFilters && (
          <div style={{ background: "#161616", border: "1px solid #242424", borderRadius: 12, padding: "14px 14px 10px", display: "flex", flexDirection: "column", gap: 12 }}>

            {/* Rychlé filtry */}
            <div>
              <p style={{ margin: "0 0 7px", fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.06em" }}>Rychlé filtry</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {[
                  { label: "Bez kapa",    active: noCapo,          toggle: () => setNoCapo(v => !v) },
                  { label: "✨ Nové",     active: showNewOnly,      toggle: () => setShowNewOnly(v => !v) },
                  { label: "♥ Oblíbené", active: showFavOnly,      toggle: () => setShowFavOnly(v => !v) },
                  { label: "🕐 Nedávné", active: showRecentOnly,   toggle: () => setShowRecentOnly(v => !v) },
                ].map(({ label, active, toggle }) => (
                  <button key={label} onClick={toggle} style={{
                    padding: "6px 12px", borderRadius: 20,
                    border: active ? "none" : "1px solid #2e2e2e",
                    background: active ? accent : "transparent",
                    color: active ? "#000" : "#777",
                    fontWeight: active ? 700 : 400, fontSize: 12, cursor: "pointer", transition: "all 0.15s",
                  }}>{label}</button>
                ))}
              </div>
            </div>

            {/* Jazyk */}
            <div>
              <p style={{ margin: "0 0 7px", fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.06em" }}>Jazyk</p>
              <div style={{ display: "flex", gap: 6 }}>
                {[{ val: "vse", label: "Vše" }, { val: "ceske", label: "🇨🇿 České" }, { val: "zahranicni", label: "🌍 Zahraniční" }].map(({ val, label }) => (
                  <button key={val} onClick={() => setTagFilter(val)} style={{
                    padding: "6px 12px", borderRadius: 20,
                    border: tagFilter === val ? "none" : "1px solid #2e2e2e",
                    background: tagFilter === val ? accent + "33" : "transparent",
                    color: tagFilter === val ? accent : "#666",
                    fontWeight: tagFilter === val ? 700 : 400, fontSize: 12, cursor: "pointer", transition: "all 0.15s",
                  }}>{label}</button>
                ))}
              </div>
            </div>

            {/* Řazení */}
            <div>
              <p style={{ margin: "0 0 7px", fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.06em" }}>Řazení</p>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
                padding: "7px 10px", borderRadius: 10, border: "1px solid #2e2e2e",
                background: "#111", color: "#aaa", fontSize: 12, cursor: "pointer", outline: "none", width: "100%",
              }}>
                <option value="default">Výchozí pořadí</option>
                <option value="az">A–Z</option>
                <option value="diff_asc">Obtížnost ↑</option>
                <option value="diff_desc">Obtížnost ↓</option>
              </select>
            </div>

          </div>
        )}
      </div>

      {/* ── GRID / LIST ── */}
      <div style={listView ? { display: "flex", flexDirection: "column", gap: 6 } : {
        display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: 10,
      }}>
        {displaySongs.map((song, i) => (
          <SongCard
            key={song.name}
            song={song}
            accent={accent}
            isOpen={openedSong === song.name}
            onToggle={() => setOpenedSong(openedSong === song.name ? null : song.name)}
            isFav={favorites.includes(song.name)}
            onFavToggle={() => toggleFav(song.name)}
            onChordClick={handleChordClick}
            activeChord={activeChord}
            listView={listView}
            onPlayed={markPlayed}
          />
        ))}
      </div>

      {displaySongs.length === 0 && (
        <div style={{ textAlign: "center", marginTop: 60, color: "#333" }}>
          <div style={{ fontSize: 38 }}>🔍</div>
          <p style={{ fontSize: 13, marginTop: 8 }}>Nic nenalezeno</p>
          {activeChord && <button onClick={clearChord} style={{ marginTop: 8, background: "none", border: `1px solid ${accent}44`, color: accent, borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 12 }}>Zrušit filtr akordu</button>}
        </div>
      )}
      </>)}
    </div>
  )
}
