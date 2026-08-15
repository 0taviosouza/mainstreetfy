"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { demoTrack } from "../data/mockMusic";

type PlayerValue = {
  isPlaying:boolean; currentTime:number; duration:number; volume:number; isMuted:boolean;
  togglePlay:()=>void; seek:(value:number)=>void; setVolume:(value:number)=>void; toggleMute:()=>void;
};

const PlayerContext = createContext<PlayerValue | null>(null);
const DEFAULT_VOLUME = .72;
export const AUDIO_MESSAGE = "Playback is unavailable right now. Please try again.";

export function PlayerProvider({children, notify}:{children:React.ReactNode;notify:(message:string)=>void}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying,setPlaying] = useState(false);
  const [currentTime,setCurrentTime] = useState(0);
  const [duration,setDuration] = useState(0);
  const [volume,setVolumeState] = useState(DEFAULT_VOLUME);
  const [isMuted,setMuted] = useState(false);

  useEffect(()=>{
    const audio = new Audio(demoTrack.audioSrc);
    audio.preload = "metadata";
    audio.volume = DEFAULT_VOLUME;
    const time = () => setCurrentTime(audio.currentTime || 0);
    const metadata = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const ended = () => setPlaying(false);
    audio.addEventListener("timeupdate",time); audio.addEventListener("loadedmetadata",metadata); audio.addEventListener("ended",ended);
    audioRef.current = audio;
    return ()=>{audio.pause();audio.removeEventListener("timeupdate",time);audio.removeEventListener("loadedmetadata",metadata);audio.removeEventListener("ended",ended);audioRef.current=null;};
  },[]);

  const togglePlay = useCallback(async()=>{
    const audio=audioRef.current;if(!audio)return;
    if(!audio.paused){audio.pause();setPlaying(false);return;}
    try{await audio.play();setPlaying(true);}catch{setPlaying(false);notify(AUDIO_MESSAGE);}
  },[notify]);
  const seek=useCallback((value:number)=>{if(audioRef.current){audioRef.current.currentTime=value;setCurrentTime(value);}},[]);
  const changeVolume=useCallback((value:number)=>{setVolumeState(value);if(audioRef.current){audioRef.current.volume=value;audioRef.current.muted=false;}setMuted(false);},[]);
  const toggleMute=useCallback(()=>{setMuted(value=>{if(audioRef.current)audioRef.current.muted=!value;return !value;});},[]);
  const value=useMemo(()=>({isPlaying,currentTime,duration,volume,isMuted,togglePlay,seek,setVolume:changeVolume,toggleMute}),[isPlaying,currentTime,duration,volume,isMuted,togglePlay,seek,changeVolume,toggleMute]);
  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(){const value=useContext(PlayerContext);if(!value)throw new Error("usePlayer must be inside PlayerProvider");return value;}
