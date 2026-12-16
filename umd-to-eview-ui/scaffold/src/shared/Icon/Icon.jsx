import React, { useState, useEffect } from "react";
import { isIconName, resolveIconUrl } from "./icon-resolver.js";

// Icon — 统一图标组件（CSS mask 方案）
// src 收三类值，统一渲染为 CSS-mask span（currentColor 继承，暗色自动跟随）：
//   1. 本地 lucide SVG 路径（"/uploads/icons/x.svg"）—— 直接 mask，不联网
//   2. 完整 URL（http/https）或 .png/.jpg —— 直接 mask / <img>
//   3. icon-plus 图标名（"ic_public_files"）—— 内部 getIconInfo 解析名→SVG URL→mask（异步，解析中渲染空占位）
//   （内联 <svg> markup 不支持，请用路径或名）
// icon-plus 名解析经 vite proxy（相对路径同源），接口仅内网可访问（外网图标不渲染，属预期）。

// size → rem 字符串；数字（设计画布 px）兜底转换为 rem
function resolveSize(size) {
  if (typeof size === "number") {
    console.warn(
      `[Icon] size={${size}} is a number — use rem string instead (e.g. size="${(size / 16).toFixed(4).replace(/\.?0+$/, "")}rem")`
    );
    return `${parseFloat((size / 16).toFixed(4))}rem`;
  }
  return size;
}

export function Icon({ src, size = "1rem", className = "", style, onClick, title, id, ...rest }) {
  const [resolvedSrc, setResolvedSrc] = useState(() => (isIconName(src) ? "" : src));

  // 名（ic_...）→ 异步 getIconInfo 解析为 SVG URL；路径/URL 直接用
  useEffect(() => {
    if (!src) {
      setResolvedSrc("");
      return;
    }
    if (!isIconName(src)) {
      setResolvedSrc(src);
      return;
    }
    let alive = true;
    resolveIconUrl(src)
      .then((url) => {
        if (alive) setResolvedSrc(url);
      })
      .catch(() => {
        if (alive) setResolvedSrc("");
      });
    return () => {
      alive = false;
    };
  }, [src]);

  if (!src) return null;

  const resolvedSize = resolveSize(size);
  const mergedStyle = onClick ? { cursor: "pointer", ...style } : style;

  // 名解析中（异步）→ 占位空 span（保留尺寸，避免布局抖动）
  if (!resolvedSrc) {
    return React.createElement("span", {
      id,
      className,
      "aria-hidden": true,
      onClick,
      title,
      ...rest,
      style: {
        ...mergedStyle,
        display: "inline-block",
        width: resolvedSize,
        height: resolvedSize,
      },
    });
  }

  // 图标名解析出的 URL 不保证以 .svg 结尾，按名判定走 mask；
  // 路径/URL 走扩展名判定：.svg → mask，.png/.jpg → <img>
  const isSvg = isIconName(src) || /\.svg(\?.*)?$/i.test(resolvedSrc);

  // SVG → CSS mask（颜色从父元素 currentColor 继承，支持暗色切换）
  if (isSvg) {
    return React.createElement("span", {
      id,
      className,
      "aria-hidden": true,
      onClick,
      title,
      ...rest,
      style: {
        ...mergedStyle,
        display: "inline-block",
        width: resolvedSize,
        height: resolvedSize,
        backgroundColor: "currentColor",
        maskImage: `url(${resolvedSrc})`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskImage: `url(${resolvedSrc})`,
        WebkitMaskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
      },
    });
  }

  // PNG / JPG → img 标签（不支持颜色继承）
  return React.createElement("img", {
    src: resolvedSrc,
    id,
    className,
    alt: "",
    "aria-hidden": true,
    onClick,
    title,
    ...rest,
    style: {
      ...mergedStyle,
      display: "inline-block",
      verticalAlign: "middle",
      width: resolvedSize,
      height: resolvedSize,
    },
  });
}

export default Icon;
