import { useState, useEffect } from "react";
import { isIconName, resolveIconUrl } from "./icon-resolver.js";

// useIconUrl —— string 型图标位的图标名→URL 预载 hook。
// src 为路径/URL → 直接返回 src（lucide 本地路径、http URL 均此路径，不经接口）；
// src 为 icon-plus 图标名（ic_...）→ getIconInfo 解析成 SVG URL 字符串（未就绪 ''）。
//
// 仅供 eview-ui 只收图片路径/base64 字符串的图标位（Button.leftIcon/rightIcon、Card.icon、
// Tree.iconLeaf、Accordion.icon、Crumbs.icon、SelectCard 选项级 icon 等约 20 个）。
// 不烘焙色（原始 URL）；主题无关（string 位渲染成 <img src>/background-image，隔离文档不继承 currentColor，
// 不随主题翻转——需随主题翻转的图标改放 ReactNode 型图标位用 <Icon>）。
// lucide string 位直接传路径，不需本 hook。
export function useIconUrl(src) {
  const [url, setUrl] = useState(() => (isIconName(src) ? "" : src));

  useEffect(() => {
    if (!src) {
      setUrl("");
      return;
    }
    if (!isIconName(src)) {
      setUrl(src);
      return;
    }
    let alive = true;
    resolveIconUrl(src)
      .then((u) => {
        if (alive) setUrl(u);
      })
      .catch(() => {
        if (alive) setUrl("");
      });
    return () => {
      alive = false;
    };
  }, [src]);

  return url;
}
