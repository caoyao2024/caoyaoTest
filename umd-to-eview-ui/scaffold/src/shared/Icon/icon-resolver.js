// icon-resolver.js — 图标名 → SVG URL 解析（icon-plus getIconInfo 接口）
//
// 仅用于 <Icon src={name}> / useIconUrl(name)：把 icon-plus 图标名（ic_<domain>_<rest>）
// 解析成可直接用于 CSS mask / <img src> 的 SVG 文件 URL。
// 路径 / URL / 内联 <svg> 不经此解析（由 <Icon> 直接 mask）。
//
// 接口 origin https://octo.hdesign.huawei.com 经 scaffold vite.config.js 的
// ^/(assetRepository|designAssets) 代理转发（相对路径同源，避免跨域）。
// 接口仅内网可访问（外网图标不渲染，属预期）。

const ICON_API_BASE = "/assetRepository/iconPlus/getIconInfo";
const ICON_SOURCE_ID = 6;
const ICON_TOP_K = 2;
const ICON_ORIGIN = "https://octo.hdesign.huawei.com";

/**
 * 判断 src 是否为「图标名称」（交给 getIconInfo 解析）。
 * URL（http/https/协议相对）、路径（/、./、../、*.svg）、内联 <svg>、data:/blob:/file: 均不视为名称。
 */
export function isIconName(src) {
  if (!src) return false;
  if (/^\s*<svg[\s>]/i.test(src)) return false;
  if (/^(https?:)?\/\//i.test(src)) return false;
  if (/^(data|blob|file):/i.test(src)) return false;
  if (/^[./]/.test(src)) return false;
  if (/\.svg(\?|#|$)/i.test(src)) return false;
  return /^[A-Za-z0-9_\-一-鿿]+( [A-Za-z0-9_\-一-鿿]+)*$/.test(src);
}

// 完整 origin URL 剥成相对路径走 vite 代理（同源，避免 mask/img 跨域）；
// getIconInfo 接口本身已是相对路径（/assetRepository/...），直接用。
function toProxiedUrl(src) {
  if (src.startsWith(ICON_ORIGIN)) return src.slice(ICON_ORIGIN.length);
  return src;
}

// 从 getIconInfo 响应中取第一条图标的 url（兼容多种常见包裹结构）
function pickFirstIconUrl(data) {
  const arr = Array.isArray(data) ? data : [data];
  for (const item of arr) {
    const icons = item?.icons;
    const first = Array.isArray(icons) ? icons[0] : undefined;
    if (typeof first?.url === "string" && first.url) return first.url;
  }
  return undefined;
}

const nameUrlCache = new Map(); // name → Promise<url>（成功后本会话内不再请求；失败不缓存可重试）

/**
 * 图标名称 → 图标 SVG URL（已剥成 vite 代理同源相对路径）。
 * @param {string} name icon-plus 图标名（ic_...）
 * @returns {Promise<string>} SVG 文件 URL（可直接用于 maskImage / <img src>）
 */
export function resolveIconUrl(name) {
  const cached = nameUrlCache.get(name);
  if (cached) return cached;
  const api = `${ICON_API_BASE}?keyword=${encodeURIComponent(name)}&topK=${ICON_TOP_K}&source_id=${ICON_SOURCE_ID}`;
  const p = fetch(api, { credentials: "include" })
    .then((res) => {
      if (!res.ok) throw new Error(`[Icon] getIconInfo failed: ${res.status} (${name})`);
      return res.text();
    })
    .then((text) => JSON.parse(text))
    .then((data) => {
      const url = pickFirstIconUrl(data);
      if (!url) throw new Error(`[Icon] getIconInfo 未命中图标: "${name}"`);
      return toProxiedUrl(url);
    });
  p.catch(() => nameUrlCache.delete(name));
  nameUrlCache.set(name, p);
  return p;
}
