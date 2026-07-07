import zabuApp from "@/assets/ZABU.png";
import zabuVideo from "@/assets/Zabu2026MP4VİDEOS.mp4";
import locaApp from "@/assets/LOCA.webp";
import loca1 from "@/assets/LOCA1.jpeg";
import loca2 from "@/assets/LOCA2.jpeg";
import loca3 from "@/assets/LOCA3.jpeg";
import nivaApp from "@/assets/NİVA.png";
import niva1 from "@/assets/NİVA1.jpeg";
import niva2 from "@/assets/NİVA2.jpeg";
import niva3 from "@/assets/NİVA3.jpeg";
import greedy from "@/assets/game-greedy.jpg";
import fruit from "@/assets/game-fruit.jpg";
import zabuGame from "@/assets/game-zabu.jpg";
import greedyGallery from "@/assets/GreedyPinksGames.jpeg";
import fruitGallery from "@/assets/FruitPartyGames.jpeg";
import zabuGallery from "@/assets/ZabuSlotGames.jpeg";

export type GalleryItem =
  | string
  | { readonly type: "video"; readonly src: string; readonly poster: string };

export function isGalleryVideo(
  item: GalleryItem,
): item is { readonly type: "video"; readonly src: string; readonly poster: string } {
  return typeof item === "object" && item !== null && item.type === "video";
}

export const apps = [
  {
    id: "zabu",
    image: zabuApp,
    nameKey: "app.zabu.name",
    typeKey: "app.zabu.type",
    descKey: "app.zabu.desc",
    accent: "from-sky-500 to-indigo-600",
    transparentImage: true,
    demoNoteKey: "app.zabu.demo",
    gallery: [{ type: "video", src: zabuVideo, poster: zabuApp }],
  },
  {
    id: "loca",
    image: locaApp,
    nameKey: "app.loca.name",
    typeKey: "app.loca.type",
    descKey: "app.loca.desc",
    accent: "from-violet-500 to-fuchsia-500",
    gallery: [loca3, loca1, loca2],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.trloca.app&hl=tr",
  },
  {
    id: "niva",
    image: nivaApp,
    nameKey: "app.niva.name",
    typeKey: "app.niva.type",
    descKey: "app.niva.desc",
    accent: "from-cyan-500 to-blue-600",
    transparentImage: true,
    gallery: [niva2, niva3, niva1],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.devexatech.niva&hl=tr",
  },
] as const;

export const games = [
  {
    id: "greedy",
    image: greedy,
    nameKey: "game.greedy.name",
    descKey: "game.greedy.desc",
    accent: "from-pink-500 to-fuchsia-500",
    gallery: [greedyGallery],
  },
  {
    id: "fruit",
    image: fruit,
    nameKey: "game.fruit.name",
    descKey: "game.fruit.desc",
    accent: "from-amber-400 to-rose-500",
    gallery: [fruitGallery],
  },
  {
    id: "zabu",
    image: zabuGame,
    nameKey: "game.zabu.name",
    descKey: "game.zabu.desc",
    accent: "from-amber-300 to-sky-500",
    gallery: [zabuGallery],
  },
] as const;

export type AppId = (typeof apps)[number]["id"];
export type GameId = (typeof games)[number]["id"];

export function getAppById(id: string) {
  return apps.find((app) => app.id === id);
}

export function getGameById(id: string) {
  return games.find((game) => game.id === id);
}
