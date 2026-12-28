import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const isPreview = () => !/(^|\.)lmn3\.digital$/.test(window.location.hostname);

/** True on previews and local builds, false on the live domain and in the pre-built HTML. */
export const useIsPreviewSite = () => useSyncExternalStore(subscribe, isPreview, () => false);
