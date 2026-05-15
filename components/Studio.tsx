"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Trash2, Edit2, Save, Music, BookOpen, Disc, Lock } from "lucide-react";
import { Album, Track, Lyrics } from "@/lib/types";
import { toast } from "sonner";

const STUDIO_PASSWORD = "geier2026";

interface StudioProps {
  isOpen: boolean;
  onClose: () => void;
  albums: Album[];
  lyrics: Lyrics[];
  onAlbumsChange: (albums: Album[]) => void;
  onLyricsChange: (lyrics: Lyrics[]) => void;
}

export function Studio({ isOpen, onClose, albums, lyrics, onAlbumsChange, onLyricsChange }: StudioProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [activeTab, setActiveTab] = useState<"albums" | "tracks" | "lyrics">("albums");

  // Forms
  const [newAlbum, setNewAlbum] = useState({ title: "", cover: "", year: new Date().getFullYear(), description: "" });
  const [newTrack, setNewTrack] = useState({ albumId: "", title: "", duration: "", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" });
  const [newLyrics, setNewLyrics] = useState({ trackId: "", content: "" });

  // Editing
  const [editingAlbumId, setEditingAlbumId] = useState<string | null>(null);
  const [editingTrackId, setEditingTrackId] = useState<string | null>(null);
  const [editingLyricsId, setEditingLyricsId] = useState<string | null>(null);

  const [editAlbum, setEditAlbum] = useState<Partial<Album>>({});
  const [editTrack, setEditTrack] = useState<Partial<Track>>({});
  const [editLyrics, setEditLyrics] = useState<Partial<Lyrics>>({});

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === STUDIO_PASSWORD) {
      setIsAuthenticated(true);
      setPassword("");
      toast.success("Welcome to the Studio");
    } else {
      toast.error("Incorrect access code");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    onClose();
  };

  // ===== ALBUM CRUD =====
  const createAlbum = () => {
    if (!newAlbum.title || !newAlbum.cover) {
      toast.error("Title and cover URL are required");
      return;
    }
    const album: Album = {
      id: "alb_" + Date.now(),
      title: newAlbum.title,
      cover: newAlbum.cover,
      year: newAlbum.year,
      description: newAlbum.description || "A new generative work by Dimitri Geier — AI-assisted, Urantia-inspired.",
      tracks: [],
    };
    onAlbumsChange([...albums, album]);
    setNewAlbum({ title: "", cover: "", year: new Date().getFullYear(), description: "" });
    toast.success("Album created");
  };

  const startEditAlbum = (album: Album) => {
    setEditingAlbumId(album.id);
    setEditAlbum({ ...album });
  };

  const saveAlbumEdit = () => {
    if (!editingAlbumId) return;
    const updated = albums.map(a => 
      a.id === editingAlbumId ? { ...a, ...editAlbum } as Album : a
    );
    onAlbumsChange(updated);
    setEditingAlbumId(null);
    setEditAlbum({});
    toast.success("Album updated");
  };

  const deleteAlbum = (id: string) => {
    if (!confirm("Delete this album and all its tracks?")) return;
    const updatedAlbums = albums.filter(a => a.id !== id);
    // Clean up orphaned lyrics
    const trackIds = updatedAlbums.flatMap(a => a.tracks.map(t => t.id));
    const cleanedLyrics = lyrics.filter(l => trackIds.includes(l.trackId));
    onAlbumsChange(updatedAlbums);
    onLyricsChange(cleanedLyrics);
    toast.success("Album removed");
  };

  // ===== TRACK CRUD =====
  const createTrack = () => {
    if (!newTrack.albumId || !newTrack.title || !newTrack.duration) {
      toast.error("Select album, title and duration");
      return;
    }
    const track: Track = {
      id: "t_" + Date.now(),
      title: newTrack.title,
      duration: newTrack.duration,
      audioUrl: newTrack.audioUrl || "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    };
    
    const updated = albums.map(album => {
      if (album.id === newTrack.albumId) {
        return { ...album, tracks: [...album.tracks, track] };
      }
      return album;
    });
    onAlbumsChange(updated);
    setNewTrack({ albumId: "", title: "", duration: "", audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" });
    toast.success("Track added to album");
  };

  const startEditTrack = (track: Track, albumId: string) => {
    setEditingTrackId(track.id);
    setEditTrack({ ...track });
  };

  const saveTrackEdit = () => {
    if (!editingTrackId) return;
    
    const updated = albums.map(album => ({
      ...album,
      tracks: album.tracks.map(t =>
        t.id === editingTrackId ? { ...t, ...editTrack } as Track : t
      )
    }));
    onAlbumsChange(updated);
    setEditingTrackId(null);
    setEditTrack({});
    toast.success("Track updated");
  };

  const deleteTrack = (trackId: string) => {
    if (!confirm("Delete this track?")) return;
    const updated = albums.map(album => ({
      ...album,
      tracks: album.tracks.filter(t => t.id !== trackId)
    }));
    onAlbumsChange(updated);
    // Remove associated lyrics
    const cleaned = lyrics.filter(l => l.trackId !== trackId);
    onLyricsChange(cleaned);
    toast.success("Track removed");
  };

  // ===== LYRICS CRUD =====
  const createLyrics = () => {
    if (!newLyrics.trackId || !newLyrics.content.trim()) {
      toast.error("Select a track and enter lyrics");
      return;
    }
    const lyric: Lyrics = {
      id: "lyr_" + Date.now(),
      trackId: newLyrics.trackId,
      content: newLyrics.content.trim(),
    };
    onLyricsChange([...lyrics, lyric]);
    setNewLyrics({ trackId: "", content: "" });
    toast.success("Lyrics saved");
  };

  const startEditLyrics = (lyric: Lyrics) => {
    setEditingLyricsId(lyric.id);
    setEditLyrics({ ...lyric });
  };

  const saveLyricsEdit = () => {
    if (!editingLyricsId) return;
    const updated = lyrics.map(l =>
      l.id === editingLyricsId ? { ...l, ...editLyrics } as Lyrics : l
    );
    onLyricsChange(updated);
    setEditingLyricsId(null);
    setEditLyrics({});
    toast.success("Lyrics updated");
  };

  const deleteLyrics = (id: string) => {
    if (!confirm("Delete these lyrics?")) return;
    onLyricsChange(lyrics.filter(l => l.id !== id));
    toast.success("Lyrics deleted");
  };

  // Helper: get all tracks flat
  const allTracks = albums.flatMap(a => a.tracks.map(t => ({ ...t, albumTitle: a.title })));

  const getTrackTitle = (trackId: string) => {
    const t = allTracks.find(t => t.id === trackId);
    return t ? t.title : "Unknown Track";
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-end" onClick={onClose}>
      <motion.div 
        className="studio-panel"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 26, stiffness: 220 }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="studio-header px-9 py-7 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-full bg-[#C9A962] flex items-center justify-center">
              <Lock size={18} className="text-[#050505]" />
            </div>
            <div>
              <div className="font-display text-2xl tracking-tight">THE STUDIO</div>
              <div className="text-[10px] text-[#00F0FF] tracking-[2px] -mt-1">URANTIAN ARCHIVE</div>
            </div>
          </div>
          <button onClick={onClose} className="text-[#A3A3A3] hover:text-white p-2">
            <X size={22} />
          </button>
        </div>

        {!isAuthenticated ? (
          /* PASSWORD GATE */
          <div className="flex flex-col items-center justify-center h-[calc(100vh-120px)] px-12 text-center">
            <div className="mb-8">
              <Music size={52} className="mx-auto text-[#00F0FF] mb-6" />
              <div className="font-display text-4xl tracking-[-1.5px] mb-3">Private Access</div>
              <p className="text-[#A3A3A3] max-w-[340px]">Enter the access code to create and manage the Dimitri Geier / Urantian Beats archive.</p>
            </div>
            
            <form onSubmit={handleLogin} className="w-full max-w-[300px]">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="ACCESS CODE"
                className="input-lux text-center tracking-[4px] mb-4"
                autoFocus
              />
              <button type="submit" className="btn-lux gold w-full">ENTER THE STUDIO</button>
            </form>
            <p className="text-[10px] text-[#555] mt-9">Hint: the year of this archive</p>
          </div>
        ) : (
          /* MAIN STUDIO INTERFACE */
          <div className="p-9">
            {/* Tabs */}
            <div className="flex gap-2 mb-8 border-b border-[#222] pb-1">
              {[
                { key: "albums", label: "Albums", icon: Disc },
                { key: "tracks", label: "Tracks", icon: Music },
                { key: "lyrics", label: "Lyrics", icon: BookOpen },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm tracking-[0.5px] border-b-2 transition-all ${activeTab === tab.key ? "border-[#C9A962] text-white" : "border-transparent text-[#777] hover:text-[#A3A3A3]"}`}
                >
                  <tab.icon size={15} /> {tab.label}
                </button>
              ))}
            </div>

            {/* ALBUMS TAB */}
            {activeTab === "albums" && (
              <div className="space-y-9">
                <div>
                  <div className="section-title mb-4">Create New Album</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input className="input-lux" placeholder="Album Title" value={newAlbum.title} onChange={e => setNewAlbum({ ...newAlbum, title: e.target.value })} />
                    <input className="input-lux" placeholder="Cover Image URL (picsum or direct)" value={newAlbum.cover} onChange={e => setNewAlbum({ ...newAlbum, cover: e.target.value })} />
                    <input type="number" className="input-lux" placeholder="Year" value={newAlbum.year} onChange={e => setNewAlbum({ ...newAlbum, year: parseInt(e.target.value) })} />
                    <button onClick={createAlbum} className="btn-lux gold md:col-span-2">+ ADD ALBUM TO ARCHIVE</button>
                  </div>
                  <textarea className="input-lux mt-4" placeholder="Description (poetic, optional)" value={newAlbum.description} onChange={e => setNewAlbum({ ...newAlbum, description: e.target.value })} />
                </div>

                <div>
                  <div className="section-title mb-3">All Albums ({albums.length})</div>
                  <div className="space-y-3">
                    {albums.map(album => (
                      <div key={album.id} className="bg-[#0a0a0a] border border-[#222] rounded-xl p-4 flex gap-4">
                        <img src={album.cover} alt="" className="w-16 h-16 object-cover rounded-md flex-shrink-0 border border-[#333]" />
                        <div className="flex-1 min-w-0">
                          {editingAlbumId === album.id ? (
                            <div className="space-y-2">
                              <input className="input-lux text-sm" value={editAlbum.title as string} onChange={e => setEditAlbum({ ...editAlbum, title: e.target.value })} />
                              <input className="input-lux text-sm" value={editAlbum.cover as string} onChange={e => setEditAlbum({ ...editAlbum, cover: e.target.value })} />
                              <textarea className="input-lux text-sm" value={editAlbum.description as string} onChange={e => setEditAlbum({ ...editAlbum, description: e.target.value })} />
                              <div className="flex gap-2">
                                <button onClick={saveAlbumEdit} className="btn-lux text-xs py-1 px-4">SAVE</button>
                                <button onClick={() => setEditingAlbumId(null)} className="btn-lux text-xs py-1 px-4">CANCEL</button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="font-medium tracking-tight">{album.title} <span className="text-[#00F0FF] text-xs font-mono ml-1">{album.year}</span></div>
                              <div className="text-xs text-[#777] line-clamp-2 mt-0.5">{album.description}</div>
                              <div className="text-[10px] text-[#555] mt-1">{album.tracks.length} TRACKS</div>
                            </>
                          )}
                        </div>
                        <div className="flex flex-col gap-1.5 text-[#777]">
                          <button onClick={() => startEditAlbum(album)} className="p-2 hover:text-[#00F0FF]"><Edit2 size={15} /></button>
                          <button onClick={() => deleteAlbum(album.id)} className="p-2 hover:text-red-400"><Trash2 size={15} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TRACKS TAB */}
            {activeTab === "tracks" && (
              <div className="space-y-9">
                <div>
                  <div className="section-title mb-4">Add Track to Album</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select className="select-lux" value={newTrack.albumId} onChange={e => setNewTrack({ ...newTrack, albumId: e.target.value })}>
                      <option value="">Select Album...</option>
                      {albums.map(a => <option key={a.id} value={a.id}>{a.title} ({a.year})</option>)}
                    </select>
                    <input className="input-lux" placeholder="Track Title" value={newTrack.title} onChange={e => setNewTrack({ ...newTrack, title: e.target.value })} />
                    <input className="input-lux" placeholder="Duration (4:32)" value={newTrack.duration} onChange={e => setNewTrack({ ...newTrack, duration: e.target.value })} />
                    <input className="input-lux" placeholder="Audio URL" value={newTrack.audioUrl} onChange={e => setNewTrack({ ...newTrack, audioUrl: e.target.value })} />
                    <button onClick={createTrack} className="btn-lux gold md:col-span-2">+ ADD TRACK</button>
                  </div>
                </div>

                <div>
                  <div className="section-title mb-3">All Tracks</div>
                  <div className="space-y-2 text-sm">
                    {allTracks.length === 0 && <div className="text-[#555] py-6">No tracks yet. Add your first above.</div>}
                    {albums.map(album => (
                      <div key={album.id} className="mb-4">
                        <div className="text-[#00F0FF] text-xs tracking-widest mb-2 pl-1">{album.title.toUpperCase()}</div>
                        {album.tracks.map(track => (
                          <div key={track.id} className="flex items-center bg-[#0a0a0a] border border-[#222] rounded-lg px-5 py-3 mb-1.5">
                            <div className="flex-1">
                              {editingTrackId === track.id ? (
                                <div className="flex gap-2">
                                  <input className="input-lux flex-1 py-1" value={editTrack.title as string} onChange={e => setEditTrack({ ...editTrack, title: e.target.value })} />
                                  <input className="input-lux w-20 py-1" value={editTrack.duration as string} onChange={e => setEditTrack({ ...editTrack, duration: e.target.value })} />
                                  <button onClick={saveTrackEdit} className="text-[#C9A962]"><Save size={16} /></button>
                                </div>
                              ) : (
                                <div className="flex items-center gap-3">
                                  <span>{track.title}</span>
                                  <span className="text-xs font-mono text-[#666]">{track.duration}</span>
                                </div>
                              )}
                            </div>
                            <div className="flex gap-1 text-[#666]">
                              <button onClick={() => startEditTrack(track, album.id)} className="p-2 hover:text-[#C9A962]"><Edit2 size={15} /></button>
                              <button onClick={() => deleteTrack(track.id)} className="p-2 hover:text-red-400"><Trash2 size={15} /></button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* LYRICS TAB */}
            {activeTab === "lyrics" && (
              <div className="space-y-9">
                <div>
                  <div className="section-title mb-4">Add Lyrics to Track</div>
                  <div className="space-y-4">
                    <select className="select-lux w-full" value={newLyrics.trackId} onChange={e => setNewLyrics({ ...newLyrics, trackId: e.target.value })}>
                      <option value="">Select Track...</option>
                      {allTracks.map(t => (
                        <option key={t.id} value={t.id}>{t.title} — {t.albumTitle}</option>
                      ))}
                    </select>
                    <textarea 
                      className="input-lux min-h-[160px] font-poetic" 
                      placeholder="Paste the full lyrics here. Use line breaks for verses."
                      value={newLyrics.content} 
                      onChange={e => setNewLyrics({ ...newLyrics, content: e.target.value })} 
                    />
                    <button onClick={createLyrics} className="btn-lux gold w-full">SAVE LYRICS TO ARCHIVE</button>
                  </div>
                </div>

                <div>
                  <div className="section-title mb-3">Saved Lyrics ({lyrics.length})</div>
                  <div className="space-y-3">
                    {lyrics.length === 0 && <div className="text-[#555]">No lyrics yet.</div>}
                    {lyrics.map(lyric => (
                      <div key={lyric.id} className="bg-[#0a0a0a] border border-[#222] rounded-xl p-5">
                        <div className="flex justify-between mb-2">
                          <div className="text-sm font-medium text-[#C9A962]">{getTrackTitle(lyric.trackId)}</div>
                          <div className="flex gap-2">
                            <button onClick={() => startEditLyrics(lyric)} className="text-[#777] hover:text-[#C9A962]"><Edit2 size={15} /></button>
                            <button onClick={() => deleteLyrics(lyric.id)} className="text-[#777] hover:text-red-400"><Trash2 size={15} /></button>
                          </div>
                        </div>
                        {editingLyricsId === lyric.id ? (
                          <div>
                            <textarea className="input-lux min-h-[140px]" value={editLyrics.content as string} onChange={e => setEditLyrics({ ...editLyrics, content: e.target.value })} />
                            <div className="flex gap-2 mt-3">
                              <button onClick={saveLyricsEdit} className="btn-lux text-xs">SAVE</button>
                              <button onClick={() => setEditingLyricsId(null)} className="btn-lux text-xs">CANCEL</button>
                            </div>
                          </div>
                        ) : (
                          <div className="text-sm text-[#B3B3B3] whitespace-pre-line leading-relaxed line-clamp-4 font-poetic">
                            {lyric.content}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-12 pt-6 border-t border-[#222] flex justify-between text-xs text-[#555]">
              <button onClick={handleLogout} className="hover:text-[#C9A962]">SIGN OUT OF STUDIO</button>
              <div>Changes persist in your browser</div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
