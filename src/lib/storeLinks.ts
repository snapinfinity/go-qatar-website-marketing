export const APP_STORE_URL = "https://apps.apple.com/us/app/go-qatar/id6756709380";
const PLAY_LISTING = "https://play.google.com/store/apps/details?id=com.snapinfinity.goqatar";

export const INSTAGRAM_URL = "https://www.instagram.com/goqatar.app/";

/** Google Play link tagged with where on the site it sits. The `referrer` value is what
 * Play Console reads to report installs by UTM source, medium and campaign. */
export function playStoreUrl(placement: string): string {
  const utm = `utm_source=goqatar.app&utm_medium=website&utm_campaign=${placement}`;
  return `${PLAY_LISTING}&referrer=${encodeURIComponent(utm)}`;
}

export function getDeviceStoreLink(placement: string): string | null {
  if (typeof window === "undefined") return null;
  const ua = navigator.userAgent;
  if (/iPad|iPhone|iPod/.test(ua)) return APP_STORE_URL;
  if (/Android/.test(ua)) return playStoreUrl(placement);
  return null;
}
