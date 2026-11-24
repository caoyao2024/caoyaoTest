import { useState, useEffect } from "react";
import Button from "@cloudsop/eview-ui/Button";
import { getIconBase64 } from "@/components/svg-icon";

/**
 * IconTextButton —— eview-ui Button.leftIcon/rightIcon 收 string（图片路径/base64 data URL），
 * 源 antd Button.icon 是 ReactNode。本组件用 getIconBase64 把 icon+ 名异步预载为 base64 data URL
 * 传入 leftIcon（useEffect+useState 预载，不可同步赋值，见 references/components/Icon.md）。
 *
 * 其余 Button props（text/status/size/disabled/onClick/style/className/...）原样透传。
 */
export default function IconTextButton({
  icon,
  iconColor,
  iconSize = 16,
  right = false,
  ...buttonProps
}) {
  const [iconUrl, setIconUrl] = useState("");
  useEffect(() => {
    let alive = true;
    if (!icon) {
      setIconUrl("");
      return;
    }
    getIconBase64(icon, { color: iconColor, size: iconSize }).then((url) => {
      if (alive && url) setIconUrl(url);
    });
    return () => {
      alive = false;
    };
  }, [icon, iconColor, iconSize]);

  const iconProp = right ? { rightIcon: iconUrl } : { leftIcon: iconUrl };
  return <Button {...iconProp} {...buttonProps} />;
}
