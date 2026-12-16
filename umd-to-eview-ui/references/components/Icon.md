# Icon 图标（@/shared/Icon 方法说明）

> 分类：通用｜本文档是图标转换方法的**集中说明**，各组件 doc 仅点式引用本文，不重复铺陈。

## 核心方案：一个 `<Icon>` + 一个 `useIconUrl`，统一两类图标

ict-coder 新图标产物里图标分两类，本 skill 统一转 `@/shared/Icon` 的 `<Icon>`（CSS-mask，`backgroundColor: currentColor` + `maskImage`，currentColor 继承父元素、暗色自动跟随）：

| 类 | 源形式 | 联网 | ReactNode 型图标位 | string 型图标位 |
|---|---|---|---|---|
| **SVG（lucide）** | `<Icon src="./public/uploads/icons/x.svg">`（本地 lucide SVG 文件，`stroke="currentColor"`） | 否（本地文件） | `<Icon src="/uploads/icons/x.svg" size="1rem"/>` | 直接传路径字符串 `/uploads/icons/x.svg` |
| **IconPlus** | `<IconPlus name="ic_public_files">`（name 是完整 `ic_<domain>_<rest>` 标识符） | 是（getIconInfo 接口，内网） | `<Icon src="ic_public_files" size="1rem"/>`（组件内部解析名→URL→mask） | `useIconUrl("ic_public_files")` → URL 字符串 |

统一 import：

```jsx
import { Icon, useIconUrl } from '@/shared/Icon';
```

**两类同形同渲染**：IconPlus 比 lucide 只多一步「name → getIconInfo → SVG URL」（组件内部异步完成），拿到 URL 后与 lucide 路径完全一样走 CSS-mask。IconPlus name **透传**作 `<Icon src>`——不引入 `@hui/icon-plus`、不要 `<IconPlus>` 组件、无名解析脚本。

> **模块来源**：`@/shared/Icon` 的实现代码已随 scaffold 提供（`src/shared/Icon/`：`Icon.jsx` + `icon-resolver.js` + `useIconUrl.js`）——**不是内网单独提供**，转换时无需另行索取。但 IconPlus 名解析运行时通过 icon-plus **getIconInfo 接口**取 SVG URL，该接口**只能在内网访问**（外网环境 IconPlus 图标不渲染，不判 FAIL——属预期行为；lucide 是本地文件，内外网都能渲染）。

> **命名冲突警告**：eview-ui 自有的 `Icon` / `SvgIcon` / `IconButton` 是废弃/不同源内置件，与 `@/shared/Icon` 的 `Icon` **同名不同源**。务必区分：
> - `import { Icon } from '@/shared/Icon'` —— ✅ scaffold 自带，**核心，允许**。
> - `import Icon from 'eview-ui/Icon'` / `from 'eview-ui/SvgIcon'` / `from 'eview-ui/svg-icons/...'` —— ❌ 废弃/不同源，**禁用**。

## `<Icon>` API（统一图标组件，ReactNode）

```jsx
import { Icon } from '@/shared/Icon';
<Icon src="/uploads/icons/search.svg" size="1rem" onClick={handleSearch} title="搜索" />
<Icon src="ic_public_files" size="1rem" />
```

| 属性 | 描述 | 类型 | 默认值 |
|---|---|---|---|
| `src` | 图标源：本地 lucide SVG 路径（`/uploads/icons/x.svg`）/ URL / **icon-plus 图标名**（`ic_...`，内部 getIconInfo 解析为 URL）/ `.png`·`.jpg` 路径（必填） | string | — |
| `size` | 图标尺寸（字符串 rem 优先；数字按设计画布 px 兜底转 rem） | string \| number | `1rem` |
| `className` / `style` | 外层 `<span>` 样式 | string / object | — |
| `onClick` | 点击回调（设了后 cursor 变 pointer） | function | — |
| `title` | 提示文本 | string | — |
| `id` | 外层 `<span>` id | string | — |
| `...rest` | **透传 props**（aria-*/role/tabIndex/data-* 等原样到 `<span>`，承接源 `<Icon>`/`<IconPlus>` 的 interactiveProps 搬迁） | — | — |

**渲染机制**：
- `.svg` 路径 / icon-plus 名（解析出的 SVG URL）→ CSS-mask（`backgroundColor: currentColor` + `maskImage: url(src)`，颜色从父元素 currentColor 继承，暗色自动跟随）。
- `.png` / `.jpg` → `<img>`（不支持颜色继承）。
- icon-plus 名解析中（异步）→ 渲染空占位 `<span>`（保留尺寸，避免布局抖动）；解析失败渲染空。
- 路径改写：源 lucide `./public/uploads/icons/x.svg` → `src="/uploads/icons/x.svg"`（`./public/uploads/`→`/uploads/`，由 extract-umd `uploadsAssets.pathRewrite` 记录、步骤 3 子 agent 改写）。

## `useIconUrl(src)` API（string 型图标位专用 hook）

string 型图标位只收图片路径/URL 字符串（eview-ui 渲染成 `<img src>` 或 `background-image: url()`）。lucide 直接传路径；IconPlus 用 `useIconUrl` 把图标名预解析成 URL 字符串：

```jsx
import { useIconUrl } from '@/shared/Icon';

// IconPlus string 位（Button.leftIcon 收图片路径字符串）
function FilesButton() {
  const leftIcon = useIconUrl('ic_public_files');
  return <Button text="文件" leftIcon={leftIcon} />;
}

// lucide string 位——直接传路径，不需 hook
<Card icon="/uploads/icons/star.svg" />
```

| 参数 | 描述 | 类型 | 默认 |
|---|---|---|---|
| `src` | 图标源：icon-plus 图标名（`ic_...`，getIconInfo 解析为 URL）/ 路径 / URL | string | — |
| **返回** | URL 字符串（icon-plus 名未就绪时 `''`；路径/URL 直接返回原值） | string | — |

**机制与取舍**：
- icon-plus 名 → 内部 `resolveIconUrl(name)`（getIconInfo → `icons[0].url`，剥成 vite proxy 同源相对路径，`nameUrlCache` 缓存）。
- **不烘焙色**（原始 URL，icon+ 图标按原始形态/currentColor 渲染）。
- **主题无关**：string 位渲染成 `<img src>`/`background-image: url()`，是隔离文档，SVG 里的 `currentColor` 解析成黑色、**不随主题翻转**。这是 string 型图标位的固有限制（用户确认接受）——**需随主题翻转的图标改放 ReactNode 型图标位用 `<Icon>`**（CSS-mask，currentColor 继承生效）。
- lucide string 位直接传路径 `/uploads/icons/x.svg`（本地文件不联网、不经 hook、不需 `useIconUrl`）。

## 组件分类表（权威文档映射，已与 skill 实有 doc 核对）

### 一类：string 型 icon prop（收图片路径 / URL 字符串）

lucide → 直接传路径；IconPlus → `useIconUrl(name)` 返回 URL 字符串。

| 组件 | 图标属性 | 渲染 |
|---|---|---|
| Accordion | `icon` / `activeIcon` / `headerIcon` | `<img src>` |
| Button | `leftIcon` / `rightIcon`；`leftIconProps.{leftHoverIcon,leftDisabledIcon}`、`rightIconProps.*` | `<img src>` |
| ButtonMenu | `iconUrl` | 透传给 Button 的 left/rightIcon |
| Card | `icon` | `background-image: url()` |
| Crumbs | `icon`（item）/ `splitIcon` | `background-image: url()` |
| DivMessage | `icon` | 背景图 URL |
| FormMessage | `icon` | 背景图 URL |
| PageMessage | `icon` | 背景图 URL |
| IconButton（废弃，仅标注新方式） | `iconUrl` / `hoverIconUrl` | `background-image: url()` |
| IconButtonGroup | `iconUrl` | 透传给 IconButton |
| Loader | `iconUrl` | loading/refresh 图片路径 |
| InputSelect | `icon`（options item） | URL |
| Popup | `options[].icon` / `options[].iconActive` | URL |
| Checkbox | `icon` | URL |
| Radio | `icon` | URL |
| RadioGroup | `icon` | URL |
| Tab | `icon`（TabItem） | `background-image: url()` |
| Tree | `iconLeaf` / `iconLeafArr` / `iconExpanded` / `iconCollapsed` | 节点图标 URL |
| TreeTable | `iconLeaf` / `iconExpanded` / `iconCollapsed` | 节点图标 URL |
| Wizards | `customIcon` | URL |

### 二类：ReactNode 型 icon prop → `<Icon src={path_or_name}>`

| 组件 | 属性 | 说明 |
|---|---|---|
| Menu.SubMenu | `icon?: React.ReactElement` | 直接作为子节点渲染 |
| Menu.MenuItem | `icon` | **注意**：类型声明为 string，但实现是 `{icon}` 直接作为子节点渲染；传字符串会显示为文本，**实际应传 React 元素**（`<Icon>`） |
| PopUpMenu | `icon`（ReactNode）+ `iconUrl`（string 路径，已废弃） | `renderIcon` 先判 `React.isValidElement(icon)`，否则用 `iconUrl` 渲染 `<img>`——优先传 `<Icon>` |
| Timeline（`@/shared/Timeline` 手写） | `dot` / `icon`（ReactNode） | antd 兼容——`dot`/`icon` 直接作为节点图标渲染，传 `<Icon>`（非 url 字符串） |

### 特例：SelectPro

SelectPro options 无 `icon` 字段，用 `options[].node`（ReactNode）自定义整项展示。antd Select 选项带图标时，把图标+文本作为 node 整体渲染（图标位是 ReactNode → 用 `<Icon>`）：

```jsx
const options = [
  {
    text: 'Create', value: 1,
    node: (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
        <Icon src="/uploads/icons/create.svg" size="0.875rem" /> <span>Create</span>
      </div>
    ),
  },
];
```

> 权威表里的 "Select options[].icon"（string URL）指旧 Select（本 skill 不用，antd Select→SelectPro）。

### 不存在 / 跳过

- `Message.md`、`RadioPro.md`：skill 无此 doc，跳过。
- `Dialog`（旧，`customIcons[].iconUrl`，已弃用无 doc）→ DialogPro 无 icon prop（用 `customHeader` ReactNode），跳过。
- `Dropdown`：权威标"DropDown废弃"，但 skill Dropdown.md 是 antd 高度同构、非废弃、无 icon prop → 不动。

## 用法示例

### lucide 独立调用点 → `<Icon src=path>`

```jsx
<Icon src="/uploads/icons/search.svg" size="1rem" onClick={handleSearch} title="搜索" />
```

### IconPlus 独立调用点 → `<Icon src=name>`

```jsx
<Icon src="ic_public_files" size="1rem" onClick={openFiles} title="文件" />
```

### IconPlus string 型图标位（Button.leftIcon）→ `useIconUrl`

```jsx
function FilesButton() {
  const leftIcon = useIconUrl('ic_public_files');
  return <Button text="文件" leftIcon={leftIcon} />;
}
```

### ReactNode 型图标位（Menu.SubMenu.icon）→ `<Icon>`

```jsx
<Menu>
  <Menu.SubMenu icon={<Icon src="/uploads/icons/search.svg" size="0.875rem" />} title="查询">
    ...
  </Menu.SubMenu>
</Menu>
```

## 硬约束

1. **统一 import**：`import { Icon, useIconUrl } from '@/shared/Icon'`（scaffold 自带 `src/shared/Icon/`）。
2. **string 型 icon prop 只收字符串**（图片路径 / URL）——lucide 直接传路径、IconPlus 用 `useIconUrl(name)` 返回 URL 字符串传入；**不要塞 ReactNode**（`<Icon>`）否则不渲染。
3. **ReactNode 型 icon prop 只收 React 元素**——用 `<Icon src={path_or_name}>`；**不要塞字符串**否则不渲染。
4. **interactiveProps 必须原样透传**：源 `<Icon>`/`<IconPlus>` 的 onClick/title/aria-*/role/tabIndex/style/className/id/data-* 逐个搬到 `<Icon>`（`iconCallSites[].interactiveProps` / `iconPlusCallSites[].interactiveProps` 是搬迁依据；具体标签文本读源文件取）。
5. **两类 string 型图标位用原始路径/URL**（不烘焙色、不随主题翻转）——lucide 路径 / IconPlus `useIconUrl` URL；`<img>`/`background-image` 是隔离文档、`currentColor` 无法继承宿主 `color`。**需随主题翻转的图标放 ReactNode 型图标位用 `<Icon>`**（CSS-mask，currentColor 继承生效）。
6. **IconPlus name 透传**作 `<Icon src>`——不引入 `@hui/icon-plus`、不要 `<IconPlus>` 组件、无名解析脚本；名内部经 getIconInfo 解析为 SVG URL（vite proxy 同源，内网可访问）。
7. **禁用**：`eview-ui/Icon`（名体系不同）、`eview-ui/SvgIcon`、`eview-ui/svg-icons/*`（废弃）、`eview-ui/IconButton`（废弃）、`@/shared/SvgIcon`（已删除）、源 `public/shared/icon.jsx`/`icon-plus.jsx` import（改 `@/shared/Icon`）。check-imports.cjs 校验（SHIM_PATH_RESIDUE + EVUI_ICON_FORBIDDEN）。
8. **IconPlus 名解析接口只能在内网访问**：`<Icon src=name>` / `useIconUrl(name)` 运行时经 getIconInfo 接口取 SVG URL，外网环境 IconPlus 图标不渲染——属预期行为，不判 FAIL；lucide 是本地 SVG 文件，内外网都能渲染。校验只看 `@/shared/Icon` 是否正确转换（import 路径 + 用法），不校验图标是否实际渲染。

---

## 附录：eview-ui 内置 Icon API 速查（仅供背景理解）

> 以下为 eview-ui 自有 `Icon` 组件的 API（**本 skill 不使用**，弃用 eview-ui 图标组件后仅作背景参考，帮助理解 string 路径型 prop 的来源与图标名体系）。业务代码**不要**从 `eview-ui/Icon` 导入图标组件。

eview-ui `Icon` 可通过 `name` 取组件库图标，支持 `color`/`hoverColor`/`size`/`disabled` 等；亦支持 `iconUrl` 传自定义图片路径（作为背景图渲染）。颜色状态优先级：disabled > focus > active > hover > default。`confirm`/`default_info`/`error`/`info`/`success`/`warn`/`confirmmd`/`infomd`/`errormd`/`warnmd`/`risk`/`high_risk` 为自带颜色图标（simpleColorIcons），不受 color/hoverColor/disabledColor/activeColor/focusColor 影响。

### 各版本默认颜色

| 规范版本 | 默认色 | 悬浮色 | 禁用色 |
|---|---|---|---|
| aui2 | #707070 | #1B8ADB | #cccccc |
| aui2 (evening) | #eeeeee | #8bc3ff | rgba(238,238,238,0.3) |
| aui3 | #191919 | #0072e8 | rgba(25,25,25,0.3) |
| aui3 (evening) | #eeeeee | #8bc3ff | rgba(238,238,238,0.3) |
| aui3-1 | #191919 | #2E86DE | var(--color-icon-disabled) |
| aui3-1 (evening) | #DFDFDF | #5CA2E9 | var(--color-icon-disabled) |

### 图标名称映射（同名变体）

`top_angle`→`arrow_up`；`bottom_angle`→`arrow_down`；`right_arrow`→`Right`；`error_close`/`close_active`/`close_hover`/`default_close`/`success_close`→`close`；`default_info`/`infomd`→`info`；`confirmmd`→`confirm`；`errormd`→`error`；`warnmd`→`warn`；`blue_check`/`check_primary`→`check`。
