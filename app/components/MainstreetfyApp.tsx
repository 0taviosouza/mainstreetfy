"use client";

import { useCallback, useState } from "react";
import { Album, Bell, ChevronDown, CirclePlus, Ellipsis, Expand, Heart, Home, Library, ListMusic, Maximize2, Mic2, MonitorSpeaker, Pause, Play, Plus, Repeat2, Search, Share2, Shuffle, SkipBack, SkipForward, UserRound, Volume1, Volume2, VolumeX, X } from "lucide-react";
import { byId, demoTrack, music, MusicItem, sections } from "../data/mockMusic";
import { PlayerProvider, usePlayer } from "../context/PlayerContext";

const fallbackMessage = "Not implemented in this demo.";
const formatTime=(value:number)=>{if(!Number.isFinite(value)||value<0)return "0:00";return `${Math.floor(value/60)}:${Math.floor(value%60).toString().padStart(2,"0")}`;};

function Artwork({item,className=""}:{item:MusicItem;className?:string}){
  return <div className={`artwork ${className}`} style={{background:item.gradient}}><span className="art-noise"/><span className="art-orbit"/><b>{item.motif}</b><small>{item.title}</small></div>;
}

function IconButton({label,onClick,children,className=""}:{label:string;onClick?:()=>void;children:React.ReactNode;className?:string}){
  return <button className={`icon-button ${className}`} aria-label={label} title={label} onClick={onClick}>{children}</button>;
}

function LibrarySidebar({mock}:{mock:()=>void}){
  return <aside className="library panel desktop-only">
    <div className="brand-row"><span className="logo-mark"><i/><i/><i/></span><span>Mainstreetfy</span></div>
    <div className="library-title"><Library/><strong>Your Library</strong><button className="create" onClick={mock}><Plus/>Create</button></div>
    <div className="chip-row library-chips"><button>Playlists</button><button>Artists</button><button>Albums</button><button>Podcasts</button></div>
    <div className="library-tools"><IconButton label="Search library" onClick={mock}><Search/></IconButton><button onClick={mock}>Recents <ListMusic/></button></div>
    <div className="library-scroll">
      {music.slice(1,14).map((item,index)=><button className={`library-entry ${index===1?"selected":""}`} key={item.id} onClick={mock}>
        <Artwork item={item}/><span><strong>{item.title}</strong><small>{item.pinned&&<span className="pin">◆ </span>}{item.type} · {item.artist}</small></span>
      </button>)}
    </div>
  </aside>;
}

function TopBar({mock}:{mock:()=>void}){
  return <><header className="top-nav desktop-only"><IconButton label="Home"><Home fill="currentColor"/></IconButton><button className="search-field" onClick={mock}><Search/><span>What do you want to play?</span><kbd>⌘ K</kbd></button><div className="top-actions"><button onClick={mock}>Install App</button><IconButton label="Notifications" onClick={mock}><Bell/></IconButton><IconButton label="Friends" onClick={mock}><UserRound/></IconButton><button className="avatar" onClick={mock}>MS</button></div></header>
  <header className="mobile-header mobile-only"><div className="brand-row"><span className="logo-mark"><i/><i/><i/></span><span>Mainstreetfy</span></div><div><IconButton label="Notifications" onClick={mock}><Bell/></IconButton><button className="avatar" onClick={mock}>MS</button></div></header></>;
}

function ContentSection({title,ids,mock}:{title:string;ids:string[];mock:()=>void}){
  return <section className="content-section"><div className="section-heading"><h2>{title}</h2><button onClick={mock}>Show all</button></div><div className="album-row">{ids.map(id=>{const item=byId(id);return <button className="album-card" key={id} onClick={mock}><Artwork item={item}/><strong>{item.title}</strong><small>{item.artist}</small><span className="card-play"><Play fill="currentColor"/></span></button>})}</div></section>;
}

function HomeFeed({mock}:{mock:()=>void}){
  const quick=[byId("liked"),demoTrack,byId("samba"),byId("ai"),byId("focus"),byId("coding")];
  return <section className="home-feed panel"><TopBar mock={mock}/><div className="chip-row home-chips"><button className="active">All</button><button>Music</button><button>Podcasts</button><button>Audiobooks</button></div><div className="quick-grid">{quick.map(item=><button key={item.id} className="quick-card" onClick={mock}><Artwork item={item}/><strong>{item.title}</strong><span><Play fill="currentColor"/></span></button>)}</div>{sections.map(section=><ContentSection key={section.title} {...section} mock={mock}/>)}</section>;
}

function DesktopNowPlaying({mock}:{mock:()=>void}){
  return <aside className="desktop-now panel desktop-only"><div className="np-head"><strong>{demoTrack.title}</strong><IconButton label="More options" onClick={mock}><Ellipsis/></IconButton></div><Artwork item={demoTrack} className="np-art"/><div className="np-copy"><div><h2>{demoTrack.title}</h2><p>{demoTrack.artist}</p></div><IconButton label="Add to liked songs" onClick={mock} className="circle-action"><CirclePlus/></IconButton></div><div className="context-card"><div className="context-visual"><span>BEHIND<br/>THE TRACK</span></div><div><strong>Mainstreet Sessions</strong><button onClick={mock}>Follow</button></div><p>City lights, clean lines, and a rhythm designed for building after dark.</p></div></aside>;
}

function Progress({mobile=false}:{mobile?:boolean}){
  const {currentTime,duration,seek}=usePlayer();const max=duration||252;
  return <div className={`progress-block ${mobile?"mobile-progress":""}`}><input aria-label="Seek" type="range" min="0" max={max} step="0.1" value={Math.min(currentTime,max)} onChange={event=>seek(Number(event.target.value))} style={{"--progress":`${Math.min(100,currentTime/max*100)}%`} as React.CSSProperties}/><div className="time-row"><span>{formatTime(currentTime)}</span><span>{formatTime(duration||252)}</span></div></div>;
}

function CoreControls({mock,mobile=false}:{mock:()=>void;mobile?:boolean}){
  const {isPlaying,togglePlay}=usePlayer();return <div className={`core-controls ${mobile?"mobile-controls":""}`}><IconButton label="Shuffle" onClick={mock}><Shuffle/></IconButton><IconButton label="Previous" onClick={mock}><SkipBack fill="currentColor"/></IconButton><IconButton label={isPlaying?"Pause":"Play"} onClick={togglePlay} className="main-play">{isPlaying?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</IconButton><IconButton label="Next" onClick={mock}><SkipForward fill="currentColor"/></IconButton><IconButton label="Repeat" onClick={mock}><Repeat2/></IconButton></div>;
}

function DesktopPlayer({mock}:{mock:()=>void}){
  const {volume,setVolume,isMuted,toggleMute}=usePlayer();return <footer className="desktop-player desktop-only"><button className="playing-summary" onClick={mock}><Artwork item={demoTrack}/><span><strong>{demoTrack.title}</strong><small>{demoTrack.artist}</small></span></button><IconButton label="Add to liked songs" onClick={mock}><CirclePlus/></IconButton><div className="desktop-player-center"><CoreControls mock={mock}/><Progress/></div><div className="player-tools"><IconButton label="Lyrics" onClick={mock}><Mic2/></IconButton><IconButton label="Queue" onClick={mock}><ListMusic/></IconButton><IconButton label="Devices" onClick={mock}><MonitorSpeaker/></IconButton><IconButton label={isMuted?"Unmute":"Mute"} onClick={toggleMute}>{isMuted?<VolumeX/>:<Volume2/>}</IconButton><input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={isMuted?0:volume} onChange={event=>setVolume(Number(event.target.value))}/><IconButton label="Fullscreen" onClick={mock}><Maximize2/></IconButton></div></footer>;
}

function MobileMiniPlayer({open}:{open:()=>void}){
  const {isPlaying,togglePlay,currentTime,duration}=usePlayer();return <div className="mini-player mobile-only"><button className="mini-open" onClick={open} aria-label="Open now playing"><Artwork item={demoTrack}/><span><strong>{demoTrack.title}</strong><small>{demoTrack.artist}</small></span></button><IconButton label="Connect device"><MonitorSpeaker/></IconButton><IconButton label={isPlaying?"Pause":"Play"} onClick={togglePlay}>{isPlaying?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</IconButton><i style={{width:`${Math.min(100,currentTime/(duration||252)*100)}%`}}/></div>;
}

function MobileNav({mock}:{mock:()=>void}){return <nav className="mobile-nav mobile-only"><button><Home fill="currentColor"/><span>Home</span></button><button onClick={mock}><Search/><span>Search</span></button><button onClick={mock}><Library/><span>Your Library</span></button></nav>}

function MobileNowPlaying({close,mock}:{close:()=>void;mock:()=>void}){
  return <section className="mobile-now mobile-only"><div className="mobile-backdrop"><Artwork item={demoTrack}/></div><header><IconButton label="Close player" onClick={close}><ChevronDown/></IconButton><strong>Playing recommended tracks</strong><IconButton label="More options" onClick={mock}><Ellipsis/></IconButton></header><div className="mobile-spacer"/><div className="mobile-track"><Artwork item={demoTrack}/><div><h1>{demoTrack.title}</h1><p>{demoTrack.artist}</p></div><IconButton label="Dismiss" onClick={mock}><X/></IconButton><IconButton label="Add to liked songs" onClick={mock}><CirclePlus/></IconButton></div><Progress mobile/><CoreControls mobile mock={mock}/><div className="secondary-controls"><button onClick={mock}><MonitorSpeaker/> <span>Mainstreet device</span></button><IconButton label="Share" onClick={mock}><Share2/></IconButton><IconButton label="Queue" onClick={mock}><ListMusic/></IconButton></div><button className="lyrics-card" onClick={mock}><span>Lyrics</span><span><Share2/><Expand/></span><p>Demo lyrics are unavailable.</p></button></section>;
}

function Experience(){
  const [toast,setToast]=useState("");const [mobileNow,setMobileNow]=useState(false);
  const notify=useCallback((message=fallbackMessage)=>{setToast(message);window.setTimeout(()=>setToast(""),2200);},[]);
  const showDemoToast=useCallback(()=>notify(),[notify]);
  return <PlayerProvider notify={notify}><main className="app"><div className="desktop-layout"><LibrarySidebar mock={showDemoToast}/><HomeFeed mock={showDemoToast}/><DesktopNowPlaying mock={showDemoToast}/></div><DesktopPlayer mock={showDemoToast}/><MobileMiniPlayer open={()=>setMobileNow(true)}/><MobileNav mock={showDemoToast}/>{mobileNow&&<MobileNowPlaying close={()=>setMobileNow(false)} mock={showDemoToast}/>}<div role="status" aria-live="polite" className={`toast ${toast?"visible":""}`}>{toast}</div></main></PlayerProvider>;
}

export default Experience;
