import { useState, useEffect, useCallback, useRef } from "react";
import DivMessage from "@cloudsop/eview-ui/DivMessage";

// TODO(eview-ui): antd message 无对应（命令式全局提示）；eview-ui 用 DivMessage 受控渲染替代。
// DivMessage 渲染在父组件树会触发重渲染致输入组件失焦（已知焦点竞争），故浮层抽离独立组件 +
// 自己的 state（见 references/components/DivMessage.md / migration-workflow.md §2.3）。
// 本 hook 返回 { node, show }：node 是 <DivMessage>（display 受控），show(type,text) 触发提示。
const DISPOSE = 3000;

export function useToast() {
  const [toast, setToast] = useState({ display: false, type: "default", text: "" });
  const timer = useRef(null);

  const show = useCallback((type, text) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ display: true, type, text });
    timer.current = setTimeout(() => {
      setToast((t) => ({ ...t, display: false }));
    }, DISPOSE);
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const node = (
    <DivMessage
      display={toast.display}
      type={toast.type}
      text={toast.text}
      disposeTimeOut={DISPOSE}
      closable
    />
  );
  return { node, show };
}

// 便捷工厂：返回 show(type,text) 的快捷方法集 { success, error, warn, info }
export function useToastFn() {
  const { node, show } = useToast();
  return {
    node,
    show,
    success: (text) => show("success", text),
    error: (text) => show("error", text),
    warn: (text) => show("warn", text),
    info: (text) => show("default", text),
  };
}
