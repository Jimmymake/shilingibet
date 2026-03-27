/**
 * Opens the Ganji Support Chat widget
 * The script is loaded in index.html and exposes window.openSupportChat
 */
export function LoadGanjiSupport() {
  if (typeof window.openSupportChat === "function") {
    window.openSupportChat();
  } else {
    console.error("Ganji Support Chat not available");
  }
}
