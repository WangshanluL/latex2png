// @ts-nocheck
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const ASPECT_RATIOS = {
  "3:4": { label: "3:4 竖版", ratio: 4 / 3 },
  "4:5": { label: "4:5 竖版", ratio: 5 / 4 },
  "1:1": { label: "1:1 方形", ratio: 1 },
  "4:3": { label: "4:3 横版", ratio: 3 / 4 },
  "16:9": { label: "16:9 宽屏", ratio: 9 / 16 },
} as const;

export type AspectRatioKey = keyof typeof ASPECT_RATIOS;

interface SettingsState {
  cardWidth: number;
  cardHeight: number;
  aspectRatio: AspectRatioKey;
  viewMode: "长卡片" | "分页卡片";
  hideOverflow: boolean;
  selectedTheme: string;
  setCardWidth: (width: number) => void;
  setCardHeight: (height: number) => void;
  setAspectRatio: (ratio: AspectRatioKey) => void;
  setViewMode: (tab: string) => void;
  setHideOverflow: (hide: boolean) => void;
  setSelectedTheme: (theme: string) => void;
}

const useSettingsStore = create<SettingsState>(
  persist(
    (set, get) => ({
      cardWidth: 440,
      cardHeight: 586,
      aspectRatio: "3:4" as AspectRatioKey,
      viewMode: "分页卡片",
      hideOverflow: false,
      selectedTheme: "默认",
      setCardWidth: (width: number) => {
        const { aspectRatio } = get();
        const r = ASPECT_RATIOS[aspectRatio].ratio;
        set({ cardWidth: width, cardHeight: Math.round(width * r) });
      },
      setCardHeight: (height: number) => set({ cardHeight: height }),
      setAspectRatio: (ratio: AspectRatioKey) => {
        const { cardWidth } = get();
        const r = ASPECT_RATIOS[ratio].ratio;
        set({ aspectRatio: ratio, cardHeight: Math.round(cardWidth * r) });
      },
      setViewMode: (tab: string) => set({ viewMode: tab }),
      setHideOverflow: (hide: boolean) => set({ hideOverflow: hide }),
      setSelectedTheme: (theme: string) => set({ selectedTheme: theme }),
    }),
    {
      name: "settings2-storage",
    },
  ),
);

export default useSettingsStore;
