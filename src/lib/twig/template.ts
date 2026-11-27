/**
 * Tokenizador e analisador de templates Twig (estrutura de blocos).
 *
 * Reconhece: texto, `{{ expressão }}`, `{% if/elseif/else/endif %}`,
 * `{% for/else/endfor %}`, `{% set %}`, `{% include ... with ... only %}`,
 * `{% block/endblock %}`, `{% embed/endembed %}`, `{% layout_template %}`.
 *
 * Blocos `{% schema %}`, `{% comment %}` e `{% raw %}` são tratados no tokenizador
 * (schema/comment são descartados; raw preserva o texto como está).
 */

import { parseExpression, type Expr } from "./expression";

export type TemplateNode =
  | { kind: "text"; value: string }
  | { kind: "output"; expr: Expr }
  | { kind: "if"; branches: Array<{ cond: Expr; body: TemplateNode[] }>; elseBody: TemplateNode[] | null }
  | { kind: "for"; varName: string; iterable: Expr; body: TemplateNode[]; elseBody: TemplateNode[] | null }
  | { kind: "set"; name: string; expr: Expr }
  | { kind: "include"; pathExpr: Expr; withExpr: Expr | null; only: boolean }
  | { kind: "block"; name: string; body: TemplateNode[] }
  | { kind: "embed"; pathExpr: Expr; withExpr: Expr | null; only: boolean; blocks: TemplateNode[] }
  | { kind: "layout_template"; expr: Expr };

type TemplateToken =
  | { type: "text"; value: string }
  | { type: "output"; value: string }
  | { type: "tag"; value: string };

function readTagName(inner: string): string {
  const match = inner.trim().match(/^([A-Za-z_][A-Za-z0-9_]*)/);
  return match ? match[1]! : "";
}

function findClose(source: string, from: number, close: string): number {
  let i = from;
  let quote: string | null = null;
  while (i < source.length) {
    const ch = source[i]!;
    if (quote) {
      if (ch === "\\") {
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      i++;
      continue;
    }
    if (source.startsWith(close, i)) return i;
    i++;
  }
  return -1;
}

function findEndTag(source: string, from: number, name: string): { tagStart: number; tagEnd: number } | null {
  let search = from;
  for (;;) {
    const start = source.indexOf("{%", search);
    if (start < 0) return null;
    const close = findClose(source, start + 2, "%}");
    if (close < 0) return null;
    const inner = source.slice(start + 2, close);
    if (readTagName(inner) === name) return { tagStart: start, tagEnd: close + 2 };
    search = close + 2;
  }
}

export function tokenizeTemplate(source: string): TemplateToken[] {
  const tokens: TemplateToken[] = [];
  let i = 0;
  while (i < source.length) {
    const nextOutput = source.indexOf("{{", i);
    const nextTag = source.indexOf("{%", i);
    const nextComment = source.indexOf("{#", i);
    const candidates = [nextOutput, nextTag, nextComment].filter((n) => n >= 0);
    const next = candidates.length ? Math.min(...candidates) : -1;
    if (next < 0) {
      tokens.push({ type: "text", value: source.slice(i) });
      break;
    }
    if (next > i) tokens.push({ type: "text", value: source.slice(i, next) });

    if (source.startsWith("{{", next)) {
      const close = findClose(source, next + 2, "}}");
      if (close < 0) throw new Error("Expressão Twig sem fechamento }}");
      tokens.push({ type: "output", value: source.slice(next + 2, close) });
      i = close + 2;
      continue;
    }
    if (source.startsWith("{#", next)) {
      const close = source.indexOf("#}", next + 2);
      if (close < 0) throw new Error("Comentário Twig sem fechamento #}");
      i = close + 2;
      continue;
    }
    // tag
    const close = findClose(source, next + 2, "%}");
    if (close < 0) throw new Error("Tag Twig sem fechamento %}");
    const inner = source.slice(next + 2, close);
    const name = readTagName(inner);
    if (name === "raw") {
      const end = findEndTag(source, close + 2, "endraw");
      if (!end) throw new Error("{% raw %} sem {% endraw %}");
      tokens.push({ type: "text", value: source.slice(close + 2, end.tagStart) });
      i = end.tagEnd;
      continue;
    }
    if (name === "comment" || name === "schema") {
      const end = findEndTag(source, close + 2, name === "comment" ? "endcomment" : "endschema");
      if (!end) throw new Error(`{% ${name} %} sem fechamento`);
      i = end.tagEnd;
      continue;
    }
    tokens.push({ type: "tag", value: inner });
    i = close + 2;
  }
  return tokens;
}

function restAfterName(inner: string): string {
  const name = readTagName(inner);
  return inner.trim().slice(name.length).trim();
}

interface SplitKeywords {
  path: string;
  withSource: string | null;
  only: boolean;
}

function splitIncludeArgs(rest: string): SplitKeywords {
  const keywords: Array<{ name: "with" | "only"; start: number; end: number }> = [];
  let depth = 0;
  let quote: string | null = null;
  for (let i = 0; i < rest.length; i++) {
    const ch = rest[i]!;
    if (quote) {
      if (ch === "\\") i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      continue;
    }
    if (ch === "(" || ch === "[" || ch === "{") depth++;
    else if (ch === ")" || ch === "]" || ch === "}") depth--;
    else if (depth === 0 && /[A-Za-z_]/.test(ch)) {
      const before = i === 0 ? " " : rest[i - 1]!;
      if (/\s/.test(before)) {
        const word = rest.slice(i).match(/^([A-Za-z_][A-Za-z0-9_]*)/);
        if (word) {
          const w = word[1]!;
          const afterIdx = i + w.length;
          const after = rest[afterIdx] ?? " ";
          if ((w === "with" || w === "only") && (/\s/.test(after) || afterIdx === rest.length)) {
            keywords.push({ name: w, start: i, end: afterIdx });
            i = afterIdx - 1;
            continue;
          }
          i = afterIdx - 1;
          continue;
        }
      }
    }
  }
  const firstWith = keywords.find((k) => k.name === "with");
  const firstOnly = keywords.find((k) => k.name === "only");
  const cutAt = Math.min(
    firstWith ? firstWith.start : Number.POSITIVE_INFINITY,
    firstOnly ? firstOnly.start : Number.POSITIVE_INFINITY,
  );
  const path = rest.slice(0, Number.isFinite(cutAt) ? cutAt : rest.length).trim();
  let withSource: string | null = null;
  if (firstWith) {
    const end = firstOnly && firstOnly.start > firstWith.end ? firstOnly.start : rest.length;
    withSource = rest.slice(firstWith.end, end).trim();
  }
  return { path, withSource, only: !!firstOnly };
}

class TemplateParser {
  private tokens: TemplateToken[];
  private pos = 0;

  constructor(tokens: TemplateToken[]) {
    this.tokens = tokens;
  }

  parse(): TemplateNode[] {
    return this.parseUntil(new Set());
  }

  private parseUntil(stops: Set<string>): TemplateNode[] {
    const nodes: TemplateNode[] = [];
    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos]!;
      if (token.type === "text") {
        nodes.push({ kind: "text", value: token.value });
        this.pos++;
        continue;
      }
      if (token.type === "output") {
        nodes.push({ kind: "output", expr: parseExpression(token.value) });
        this.pos++;
        continue;
      }
      const name = readTagName(token.value);
      if (stops.has(name)) return nodes;
      switch (name) {
        case "if":
          nodes.push(this.parseIf());
          break;
        case "for":
          nodes.push(this.parseFor());
          break;
        case "set":
          nodes.push(this.parseSet());
          break;
        case "include":
          nodes.push(this.parseInclude());
          break;
        case "block":
          nodes.push(this.parseBlock());
          break;
        case "embed":
          nodes.push(this.parseEmbed());
          break;
        case "layout_template":
          nodes.push({ kind: "layout_template", expr: parseExpression(restAfterName(token.value)) });
          this.pos++;
          break;
        default:
          // Tags desconhecidas (extends, macro, etc.) são ignoradas.
          this.pos++;
          break;
      }
    }
    return nodes;
  }

  private parseIf(): TemplateNode {
    const open = this.tokens[this.pos]!;
    if (open.type !== "tag") throw new Error("Estado inválido no if");
    const branches: Array<{ cond: Expr; body: TemplateNode[] }> = [];
    let cond = parseExpression(restAfterName(open.value));
    this.pos++;
    for (;;) {
      const body = this.parseUntil(new Set(["elseif", "else", "endif"]));
      branches.push({ cond, body });
      const current = this.tokens[this.pos];
      if (!current || current.type !== "tag") throw new Error("{% if %} sem {% endif %}");
      const inner = readTagName(current.value);
      if (inner === "elseif") {
        cond = parseExpression(restAfterName(current.value));
        this.pos++;
        continue;
      }
      if (inner === "else") {
        this.pos++;
        const elseBody = this.parseUntil(new Set(["endif"]));
        const end = this.tokens[this.pos];
        if (!end || end.type !== "tag" || readTagName(end.value) !== "endif") throw new Error("{% else %} sem {% endif %}");
        this.pos++;
        return { kind: "if", branches, elseBody };
      }
      if (inner === "endif") {
        this.pos++;
        return { kind: "if", branches, elseBody: null };
      }
      throw new Error("Bloco if inválido");
    }
  }

  private parseFor(): TemplateNode {
    const open = this.tokens[this.pos]!;
    if (open.type !== "tag") throw new Error("Estado inválido no for");
    const match = open.value.trim().match(/^for\s+([A-Za-z_][A-Za-z0-9_]*)\s+in\s+([\s\S]+)$/);
    if (!match) throw new Error("Sintaxe do for inválida");
    const varName = match[1]!;
    const iterable = parseExpression(match[2]!);
    this.pos++;
    const body = this.parseUntil(new Set(["else", "endfor"]));
    const current = this.tokens[this.pos];
    if (!current || current.type !== "tag") throw new Error("{% for %} sem {% endfor %}");
    const inner = readTagName(current.value);
    if (inner === "else") {
      this.pos++;
      const elseBody = this.parseUntil(new Set(["endfor"]));
      const end = this.tokens[this.pos];
      if (!end || end.type !== "tag" || readTagName(end.value) !== "endfor") throw new Error("{% for %} sem {% endfor %}");
      this.pos++;
      return { kind: "for", varName, iterable, body, elseBody };
    }
    if (inner === "endfor") {
      this.pos++;
      return { kind: "for", varName, iterable, body, elseBody: null };
    }
    throw new Error("Bloco for inválido");
  }

  private parseSet(): TemplateNode {
    const open = this.tokens[this.pos]!;
    if (open.type !== "tag") throw new Error("Estado inválido no set");
    const match = open.value.trim().match(/^set\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*([\s\S]+)$/);
    if (!match) throw new Error("Sintaxe do set inválida");
    this.pos++;
    return { kind: "set", name: match[1]!, expr: parseExpression(match[2]!) };
  }

  private parseInclude(): TemplateNode {
    const open = this.tokens[this.pos]!;
    if (open.type !== "tag") throw new Error("Estado inválido no include");
    const split = splitIncludeArgs(restAfterName(open.value));
    this.pos++;
    return {
      kind: "include",
      pathExpr: parseExpression(split.path),
      withExpr: split.withSource ? parseExpression(split.withSource) : null,
      only: split.only,
    };
  }

  private parseBlock(): TemplateNode {
    const open = this.tokens[this.pos]!;
    if (open.type !== "tag") throw new Error("Estado inválido no block");
    const match = open.value.trim().match(/^block\s+([A-Za-z_][A-Za-z0-9_]*)$/);
    if (!match) throw new Error("Sintaxe do block inválida");
    this.pos++;
    const body = this.parseUntil(new Set(["endblock"]));
    const end = this.tokens[this.pos];
    if (!end || end.type !== "tag" || readTagName(end.value) !== "endblock") throw new Error("{% block %} sem {% endblock %}");
    this.pos++;
    return { kind: "block", name: match[1]!, body };
  }

  private parseEmbed(): TemplateNode {
    const open = this.tokens[this.pos]!;
    if (open.type !== "tag") throw new Error("Estado inválido no embed");
    const split = splitIncludeArgs(restAfterName(open.value));
    this.pos++;
    const body = this.parseUntil(new Set(["endembed"]));
    const end = this.tokens[this.pos];
    if (!end || end.type !== "tag" || readTagName(end.value) !== "endembed") throw new Error("{% embed %} sem {% endembed %}");
    this.pos++;
    return {
      kind: "embed",
      pathExpr: parseExpression(split.path),
      withExpr: split.withSource ? parseExpression(split.withSource) : null,
      only: split.only,
      blocks: body.filter((node) => node.kind === "block"),
    };
  }
}

export function parseTemplate(source: string): TemplateNode[] {
  return new TemplateParser(tokenizeTemplate(source)).parse();
}