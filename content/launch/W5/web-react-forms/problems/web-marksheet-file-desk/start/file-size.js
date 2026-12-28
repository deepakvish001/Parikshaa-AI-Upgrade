export const MB = 1024 * 1024;

/** 245760 gives "240 KB", 1572864 gives "1.5 MB". */
export function sizeText(bytes) {
  return bytes < MB ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / MB).toFixed(1)} MB`;
}
