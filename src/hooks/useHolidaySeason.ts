import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
/** 1 December to 6 January, by the visitor's own date. */
const inSeason = () => {
  const d = new Date();
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6);
};

/** False in the pre-built HTML, so nothing seasonal is baked into the page. */
export const useHolidaySeason = () => useSyncExternalStore(subscribe, inSeason, () => false);
