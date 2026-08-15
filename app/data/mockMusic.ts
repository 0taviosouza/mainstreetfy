export type MusicItem = {
  id: string;
  title: string;
  artist: string;
  type: "Album" | "Playlist" | "Podcast";
  gradient: string;
  motif: string;
  pinned?: boolean;
  audioSrc?: string;
};

export const demoTrack: MusicItem = {
  id: "mainstreet-demo",
  title: "More Than Words",
  artist: "Extreme",
  type: "Album",
  motif: "MW",
  gradient: "linear-gradient(145deg, #171717, #5c5550 48%, #b9a68d)",
  audioSrc: "/audio/demo-track.mp3",
};

export const music: MusicItem[] = [
  demoTrack,
  { id:"liked", title:"Liked Songs", artist:"248 songs", type:"Playlist", motif:"♥", gradient:"linear-gradient(135deg,#4c2cf1,#9d8bff 56%,#c9f7df)", pinned:true },
  { id:"episodes", title:"Your Episodes", artist:"Saved episodes", type:"Podcast", motif:"▶", gradient:"linear-gradient(135deg,#063c2f,#19c56d)" },
  { id:"neon", title:"Neon Drive", artist:"Atlas Avenue", type:"Album", motif:"ND", gradient:"linear-gradient(150deg,#ff477e,#552ad5 50%,#0bc9cd)" },
  { id:"architecture", title:"Midnight Architecture", artist:"Nova District", type:"Album", motif:"MA", gradient:"linear-gradient(145deg,#07111e,#295b70 48%,#d37251)" },
  { id:"parallel", title:"Parallel Lines", artist:"The Junction", type:"Album", motif:"PL", gradient:"linear-gradient(45deg,#f5d352,#e34856 55%,#5c214e)" },
  { id:"sunday", title:"Sunday Morning", artist:"Olivia Stone", type:"Album", motif:"SM", gradient:"linear-gradient(155deg,#f7bd5e,#e87355 44%,#7d5c8d)" },
  { id:"electric", title:"Electric Summer", artist:"Coastline", type:"Playlist", motif:"ES", gradient:"linear-gradient(140deg,#20bad3,#0a6478 52%,#ffbf57)" },
  { id:"after", title:"After Hours", artist:"Northbound", type:"Album", motif:"AH", gradient:"linear-gradient(145deg,#141224,#5c286c 50%,#ef4562)" },
  { id:"new", title:"New Beginnings", artist:"Maya Rivers", type:"Album", motif:"NB", gradient:"linear-gradient(145deg,#0e634f,#48b87a 50%,#e6c961)" },
  { id:"boston", title:"Lost in Boston", artist:"Harbor Lights", type:"Album", motif:"LB", gradient:"linear-gradient(150deg,#15233c,#395d86 55%,#bd8974)" },
  { id:"coding", title:"Coding After Dark", artist:"Mainstreetfy", type:"Playlist", motif:"</>", gradient:"linear-gradient(145deg,#050505,#223933 60%,#46e69a)" },
  { id:"samba", title:"Samba Skyline", artist:"Rio Avenue", type:"Playlist", motif:"SS", gradient:"linear-gradient(135deg,#e95d32,#ffbd36 48%,#178e68)" },
  { id:"focus", title:"Focus Mode", artist:"Deep Work Club", type:"Playlist", motif:"FM", gradient:"linear-gradient(155deg,#20297c,#5673e9 45%,#a39ff1)" },
  { id:"acoustic", title:"Weekend Acoustic", artist:"The Porchlights", type:"Album", motif:"WA", gradient:"linear-gradient(145deg,#6f3c27,#b77b47 52%,#eac987)" },
  { id:"ai", title:"AI Builders Podcast", artist:"Mainstreet AI", type:"Podcast", motif:"AI", gradient:"linear-gradient(145deg,#15243a,#2379a2 48%,#36d39b)" },
  { id:"signal", title:"The Signal Room", artist:"Ada Mercer", type:"Podcast", motif:"SR", gradient:"linear-gradient(135deg,#ea445d,#942f72 55%,#2b1f4f)" },
  { id:"soft", title:"Soft Focus", artist:"Cloud Studies", type:"Playlist", motif:"SF", gradient:"linear-gradient(155deg,#d3c7eb,#8eb9ce 50%,#67749c)" },
  { id:"tide", title:"High Tide Radio", artist:"Coastline FM", type:"Podcast", motif:"HT", gradient:"linear-gradient(145deg,#115d76,#20b3b9 50%,#efc660)" },
  { id:"future", title:"Future Nostalgia", artist:"Chrome Gardens", type:"Album", motif:"FN", gradient:"linear-gradient(145deg,#aa3cc9,#ff5791 45%,#ffca6b)" },
  { id:"coffee", title:"Coffee & Code", artist:"Morning Build", type:"Playlist", motif:"C+", gradient:"linear-gradient(145deg,#503126,#8f5d44 55%,#dfad71)" },
  { id:"orbit", title:"Low Orbit", artist:"Satellite Club", type:"Album", motif:"LO", gradient:"linear-gradient(145deg,#090b25,#273c91 55%,#b14ad4)" },
  { id:"vinyl", title:"Brazilian Classics", artist:"Rua 72", type:"Playlist", motif:"BC", gradient:"linear-gradient(145deg,#245a35,#e6bd37 52%,#b8342e)" },
  { id:"quiet", title:"The Quiet Hour", artist:"Nora Vale", type:"Podcast", motif:"QH", gradient:"linear-gradient(145deg,#2e3141,#777b91 54%,#d0b6a5)" },
];

export const sections = [
  { title: "Jump back in", ids: ["samba","neon","ai","architecture","acoustic"] },
  { title: "Made for you", ids: ["focus","coding","soft","electric","coffee"] },
  { title: "Recently played", ids: ["parallel","sunday","boston","future","orbit"] },
  { title: "Podcasts you might like", ids: ["ai","signal","tide","quiet"] },
];

export const byId = (id: string) => music.find(item => item.id === id)!;
