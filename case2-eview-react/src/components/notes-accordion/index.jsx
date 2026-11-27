// 附注折叠面板(原生 HTML+CSS 手写实现,支持多组同时展开)
import { useState } from "react";
import { IconPlusIcPublicChevronDown, IconPlusIcPublicChevronUp } from '@hui/icon-plus';
import "./index.css";

export default function NotesAccordion({ groups }) {
  const [openKeys, setOpenKeys] = useState(() => [groups[0] && groups[0].key]);

  const toggle = (key) => {
    setOpenKeys((keys) => (keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]));
  };

  return (
    <div className="notes-accordion">
      {groups.map((group) => {
        const open = openKeys.includes(group.key);
        return (
          <div key={group.key} className={`note-panel ${open ? "note-panel-open" : ""}`}>
            <button
              type="button"
              className="note-panel-header"
              aria-expanded={open}
              onClick={() => toggle(group.key)}
            >
              <span className="note-panel-title">{group.title}</span>
              <span className="note-panel-count">{group.items.length} 项</span>
              {open ? <IconPlusIcPublicChevronUp iconSize="0.875rem" iconColor={['currentcolor']} className="note-panel-arrow" /> : <IconPlusIcPublicChevronDown iconSize="0.875rem" iconColor={['currentcolor']} className="note-panel-arrow" />}
            </button>
            {open ? (
              <div className="note-panel-body">
                {group.items.map((item, idx) => (
                  <div key={idx} className="note-item">
                    <div className="note-item-label">{item.label}</div>
                    <div className="note-item-text">{item.text}</div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
