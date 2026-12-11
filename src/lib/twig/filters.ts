/**
 * Filtros Twig do motor NextLevel Commerce.
 *
 * Implementa o subconjunto usado pelas referências da Nuvemshop: money, t, raw,
 * css_tag, script_tag, img_tag, a_tag, static_url, product_image_url,
 * settings_image_url, has_custom_image, is_external, take, shuffle, highlight,
 * json_encode, sanitize, add_param, default, length, upper, lower, capitalize,
 * replace, split, join, trim, round, abs, google_fonts_url, block_attributes,
 * format_address, format_address_short.
 *
 * Sem escape automático de HTML (o motor renderiza HTML, como os componentes da plataforma).
 */

import { createHash } from "node:crypto";
import { stringify, toNumber, type EvalEnv, type FilterFn } from "./expression";

export interface ThemeEnv extends EvalEnv {
  translations?: Record<string, unknown>;
  currency?: string;
  assetsBase?: string;
  customImages?: string[];
  readStatic?: (path: string) => string;
}

function env(input: EvalEnv): ThemeEnv {
  return input as ThemeEnv;
}

function lookupDotted(root: unknown, path: string): unknown {
  if (root == null) return undefined;
  const parts = path.split(".");
  let current: unknown = root;
  for (const part of parts) {
    if (current == null || typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[part];
  }
  return current;
}

function escapeAttr(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function withBase(base: string, path: string): string {
  if (/^https?:\/\//i.test(path) || path.startsWith("//")) return path;
  if (!base) return path;
  const left = base.endsWith("/") ? base.slice(0, -1) : base;
  const right = path.startsWith("/") ? path.slice(1) : path;
  return `${left}/${right}`;
}

const money: FilterFn = (value, _args, input) => {
  const cents = toNumber(value);
  const currency = env(input).currency ?? "BRL";
  try {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(cents / 100);
  } catch {
    return (cents / 100).toFixed(2);
  }
};

const t: FilterFn = (value, args, input) => {
  const key = String(value ?? "");
  const found = lookupDotted(env(input).translations, key);
  let text = typeof found === "string" ? found : key;
  args.forEach((arg, index) => {
    text = text.split(`{${index + 1}}`).join(stringify(arg));
  });
  return text;
};

const raw: FilterFn = (value) => value;

const escape: FilterFn = (value) => escapeAttr(stringify(value));

const staticUrl: FilterFn = (value, _args, input) => {
  const path = String(value ?? "");
  const themeEnv = env(input);
  const base = themeEnv.assetsBase ?? "/theme/";
  const url = withBase(base, path);
  if (!themeEnv.readStatic || !/\.(?:css|js)$/i.test(path)) return url;

  const content = themeEnv.readStatic(path);
  if (!content) return url;
  const version = createHash("sha256").update(content).digest("hex").slice(0, 16);
  return `${url}${url.includes("?") ? "&" : "?"}v=${version}`;
};

const cssTag: FilterFn = (value) => {
  const url = String(value ?? "");
  return `<link rel="stylesheet" type="text/css" href="${escapeAttr(url)}" media="all">`;
};

const staticInline: FilterFn = (value, _args, input) => {
  const path = String(value ?? "");
  const read = env(input).readStatic;
  if (!read) return path;
  const base = env(input).assetsBase ?? "/theme/";
  const relative = path.startsWith(base) ? path.slice(base.length) : path.replace(/^\/+/, "");
  return read(relative);
};

const scriptTag: FilterFn = (value, args) => {
  const url = String(value ?? "");
  const asyncAttr = args[0] === true ? " async" : "";
  return `<script src="${escapeAttr(url)}"${asyncAttr}></script>`;
};

const imgTag: FilterFn = (value, args) => {
  const src = String(value ?? "");
  const alt = args[0] != null ? String(args[0]) : "";
  const attrs = args[1] && typeof args[1] === "object" ? (args[1] as Record<string, unknown>) : null;
  const classAttr = attrs?.class ? ` class="${escapeAttr(String(attrs.class))}"` : "";
  return `<img src="${escapeAttr(src)}" alt="${escapeAttr(alt)}"${classAttr}>`;
};

const aTag: FilterFn = (value, args) => {
  const href = args[0] != null ? String(args[0]) : "#";
  const title = args[1] != null && String(args[1]) ? ` title="${escapeAttr(String(args[1]))}"` : "";
  const klass = args[2] != null && String(args[2]) ? ` class="${escapeAttr(String(args[2]))}"` : "";
  return `<a href="${escapeAttr(href)}"${title}${klass}>${stringify(value)}</a>`;
};

function resolveImageUrl(value: unknown, size: unknown): string {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    const obj = value as Record<string, unknown>;
    const sizeKey = String(size ?? "");
    const urls = obj.urls;
    if (urls && typeof urls === "object") {
      const fromUrls = (urls as Record<string, unknown>)[sizeKey];
      if (typeof fromUrls === "string") return fromUrls;
    }
    const direct = obj[sizeKey];
    if (typeof direct === "string") return direct;
    if (typeof obj.url === "string") return obj.url;
    if (typeof obj.src === "string") return obj.src;
  }
  return "";
}

const productImageUrl: FilterFn = (value, args) => resolveImageUrl(value, args[0] ?? "large");
const settingsImageUrl: FilterFn = (value, args) => resolveImageUrl(value, args[0] ?? "large");

const hasCustomImage: FilterFn = (value, _args, input) => {
  const list = env(input).customImages ?? [];
  return list.includes(String(value ?? ""));
};

const isExternal: FilterFn = (value) => /^https?:\/\//i.test(String(value ?? ""));

const take: FilterFn = (value, args) => {
  const n = toNumber(args[0]);
  if (Array.isArray(value)) return value.slice(0, n);
  if (typeof value === "string") return value.slice(0, n);
  return value;
};

const shuffle: FilterFn = (value) => {
  if (!Array.isArray(value)) return value;
  const copy = [...value];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = copy[i];
    const b = copy[j];
    copy[i] = b;
    copy[j] = a;
  }
  return copy;
};

const highlight: FilterFn = (value, args) => {
  const text = stringify(value);
  const query = args[0] == null ? "" : String(args[0]);
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(escaped, "gi"), (match) => `<strong>${match}</strong>`);
};

const jsonEncode: FilterFn = (value) => {
  try {
    return JSON.stringify(value).replace(/</g, "\\u003c");
  } catch {
    return "null";
  }
};

const sanitize: FilterFn = (value) => {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
};

const addParam: FilterFn = (value, args) => {
  const url = String(value ?? "");
  const key = encodeURIComponent(String(args[0] ?? ""));
  const val = encodeURIComponent(String(args[1] ?? ""));
  if (!key) return url;
  const sep = url.includes("?") ? "&" : "?";
  return `${url}${sep}${key}=${val}`;
};

const defaultFilter: FilterFn = (value, args) => {
  if (value === undefined || value === null || value === "") return args[0];
  return value;
};

const length: FilterFn = (value) => {
  if (value == null) return 0;
  if (Array.isArray(value)) return value.length;
  if (typeof value === "string") return value.length;
  if (typeof value === "object") return Object.keys(value as Record<string, unknown>).length;
  return 0;
};

const upper: FilterFn = (value) => stringify(value).toUpperCase();
const lower: FilterFn = (value) => stringify(value).toLowerCase();
const capitalize: FilterFn = (value) => {
  const text = stringify(value);
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : text;
};
const trim: FilterFn = (value) => stringify(value).trim();
const abs: FilterFn = (value) => Math.abs(toNumber(value));
const roundFilter: FilterFn = (value, args) => {
  const precision = toNumber(args[0] ?? 0);
  const factor = 10 ** precision;
  return Math.round(toNumber(value) * factor) / factor;
};

const replace: FilterFn = (value, args) => {
  const text = stringify(value);
  const first = args[0];
  if (first && typeof first === "object") {
    let out = text;
    for (const [from, to] of Object.entries(first as Record<string, unknown>)) {
      out = out.split(from).join(stringify(to));
    }
    return out;
  }
  const search = stringify(first);
  const replacement = stringify(args[1]);
  if (!search) return text;
  return text.split(search).join(replacement);
};

const split: FilterFn = (value, args) => {
  const text = stringify(value);
  const sep = stringify(args[0] ?? " ");
  return text.split(sep);
};

const join: FilterFn = (value, args) => {
  if (!Array.isArray(value)) return stringify(value);
  return value.map(stringify).join(stringify(args[0] ?? ""));
};

const googleFontsUrl: FilterFn = (value, args) => {
  const families = Array.isArray(value) ? value : [value];
  const weights = String(args[0] ?? "400,700")
    .split(",")
    .map((w) => w.trim())
    .filter(Boolean);
  const familiesQuery = families
    .map(stringify)
    .filter(Boolean)
    .map((family) => `family=${family.trim().replace(/\s+/g, "+")}:wght@${weights.join(";")}`)
    .join("&");
  return `https://fonts.googleapis.com/css2?${familiesQuery}&display=swap`;
};

const blockAttributes: FilterFn = (value) => {
  if (!value || typeof value !== "object") return "";
  const block = value as Record<string, unknown>;
  const id = block.id != null ? ` data-block-id="${escapeAttr(String(block.id))}"` : "";
  const type = block.type != null ? ` data-block-type="${escapeAttr(String(block.type))}"` : "";
  return `${id}${type}`.trim();
};

const formatAddress: FilterFn = (value) => {
  if (!value || typeof value !== "object") return stringify(value);
  const obj = value as Record<string, unknown>;
  const parts = [obj.street, obj.number, obj.floor, obj.locality, obj.city, obj.province, obj.zipcode]
    .map((p) => (p == null ? "" : String(p)))
    .filter(Boolean);
  return parts.join("<br>");
};

const formatAddressShort: FilterFn = (value) => {
  if (!value || typeof value !== "object") return stringify(value);
  const obj = value as Record<string, unknown>;
  const parts = [obj.street, obj.number, obj.city, obj.province]
    .map((p) => (p == null ? "" : String(p)))
    .filter(Boolean);
  return parts.join(", ");
};

const dateFilter: FilterFn = (value) => stringify(value);

export const defaultFilters: Record<string, FilterFn> = {
  raw,
  escape,
  e: escape,
  t,
  translate: t,
  money,
  static_url: staticUrl,
  static_inline: staticInline,
  css_tag: cssTag,
  script_tag: scriptTag,
  img_tag: imgTag,
  a_tag: aTag,
  product_image_url: productImageUrl,
  settings_image_url: settingsImageUrl,
  has_custom_image: hasCustomImage,
  is_external: isExternal,
  take,
  shuffle,
  highlight,
  json_encode: jsonEncode,
  sanitize,
  add_param: addParam,
  default: defaultFilter,
  length,
  upper,
  lower,
  capitalize,
  trim,
  replace,
  split,
  join,
  abs,
  round: roundFilter,
  google_fonts_url: googleFontsUrl,
  block_attributes: blockAttributes,
  format_address: formatAddress,
  format_address_short: formatAddressShort,
  date: dateFilter,
};