/**
 * Analisador e avaliador de expressões Twig (subconjunto usado pelo motor NextLevel).
 *
 * Suporta: literais (número, texto, true/false/null), acesso por ponto e colchete,
 * chamadas de função, filtros (|), operadores (or, and, not, ==, !=, >, <, >=, <=,
 * in, ~, +, -, *, /, %), listas ([...]) e objetos ({ chave: valor }).
 *
 * Não faz escape de HTML (o motor renderiza HTML, como os componentes da plataforma).
 */

export class TwigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TwigError";
  }
}

export type ExprToken =
  | { type: "num"; value: number }
  | { type: "str"; value: string }
  | { type: "ident"; value: string }
  | { type: "sym"; value: string };

const SYMBOLS = ["==", "!=", ">=", "<=", ">", "<", "+", "-", "*", "/", "%", "~", "|", ".", ",", ":", "(", ")", "[", "]", "{", "}"];

export function tokenizeExpression(source: string): ExprToken[] {
  const tokens: ExprToken[] = [];
  let i = 0;
  const len = source.length;
  while (i < len) {
    const ch = source[i]!;
    if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") {
      i++;
      continue;
    }
    if (ch === "'" || ch === '"') {
      const quote = ch;
      i++;
      let out = "";
      while (i < len) {
        const c = source[i]!;
        if (c === "\\") {
          const next = source[i + 1];
          if (next === "n") out += "\n";
          else if (next === "t") out += "\t";
          else if (next === "r") out += "\r";
          else out += next ?? "";
          i += 2;
          continue;
        }
        if (c === quote) {
          i++;
          break;
        }
        out += c;
        i++;
      }
      tokens.push({ type: "str", value: out });
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let raw = "";
      while (i < len && /[0-9.]/.test(source[i]!)) {
        raw += source[i]!;
        i++;
      }
      tokens.push({ type: "num", value: Number(raw) });
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let raw = "";
      while (i < len && /[A-Za-z0-9_]/.test(source[i]!)) {
        raw += source[i]!;
        i++;
      }
      tokens.push({ type: "ident", value: raw });
      continue;
    }
    let matched = "";
    for (const sym of SYMBOLS) {
      if (source.startsWith(sym, i)) {
        matched = sym;
        break;
      }
    }
    if (matched) {
      tokens.push({ type: "sym", value: matched });
      i += matched.length;
      continue;
    }
    throw new TwigError(`Caractere inesperado na expressão: "${ch}"`);
  }
  return tokens;
}

export type Expr =
  | { kind: "literal"; value: unknown }
  | { kind: "identifier"; name: string }
  | { kind: "member"; object: Expr; property: Expr; computed: boolean }
  | { kind: "call"; callee: Expr; args: Expr[] }
  | { kind: "filter"; input: Expr; name: string; args: Expr[] }
  | { kind: "unary"; op: string; arg: Expr }
  | { kind: "binary"; op: string; left: Expr; right: Expr }
  | { kind: "array"; items: Expr[] }
  | { kind: "object"; entries: Array<{ key: string; value: Expr }> };

class ExpressionParser {
  private tokens: ExprToken[];
  private pos = 0;

  constructor(source: string) {
    this.tokens = tokenizeExpression(source);
  }

  parse(): Expr {
    const expr = this.parseOr();
    const rest = this.peek();
    if (rest) throw new TwigError(`Sobra na expressão: "${tokenText(rest)}"`);
    return expr;
  }

  private peek(): ExprToken | undefined {
    return this.tokens[this.pos];
  }

  private next(): ExprToken {
    const t = this.tokens[this.pos];
    if (!t) throw new TwigError("Expressão incompleta");
    this.pos++;
    return t;
  }

  private isSym(value: string): boolean {
    const t = this.peek();
    return !!t && t.type === "sym" && t.value === value;
  }

  private isIdent(value: string): boolean {
    const t = this.peek();
    return !!t && t.type === "ident" && t.value === value;
  }

  private expectSym(value: string): void {
    const t = this.next();
    if (t.type !== "sym" || t.value !== value) {
      throw new TwigError(`Esperava "${value}", veio "${tokenText(t)}"`);
    }
  }

  private parseOr(): Expr {
    let left = this.parseAnd();
    while (this.isIdent("or")) {
      this.next();
      left = { kind: "binary", op: "or", left, right: this.parseAnd() };
    }
    return left;
  }

  private parseAnd(): Expr {
    let left = this.parseNot();
    while (this.isIdent("and")) {
      this.next();
      left = { kind: "binary", op: "and", left, right: this.parseNot() };
    }
    return left;
  }

  private parseNot(): Expr {
    if (this.isIdent("not")) {
      this.next();
      return { kind: "unary", op: "not", arg: this.parseNot() };
    }
    return this.parseComparison();
  }

  private parseComparison(): Expr {
    let left = this.parseConcat();
    for (;;) {
      const t = this.peek();
      if (!t) break;
      const isCompareSym = t.type === "sym" && ["==", "!=", ">", "<", ">=", "<="].includes(t.value);
      const isIn = t.type === "ident" && t.value === "in";
      if (!isCompareSym && !isIn) break;
      this.next();
      left = { kind: "binary", op: t.value, left, right: this.parseConcat() };
    }
    return left;
  }

  private parseConcat(): Expr {
    let left = this.parseAdditive();
    while (this.isSym("~")) {
      this.next();
      left = { kind: "binary", op: "~", left, right: this.parseAdditive() };
    }
    return left;
  }

  private parseAdditive(): Expr {
    let left = this.parseMultiplicative();
    for (;;) {
      const t = this.peek();
      if (!t || t.type !== "sym" || (t.value !== "+" && t.value !== "-")) break;
      this.next();
      left = { kind: "binary", op: t.value, left, right: this.parseMultiplicative() };
    }
    return left;
  }

  private parseMultiplicative(): Expr {
    let left = this.parseUnary();
    for (;;) {
      const t = this.peek();
      if (!t || t.type !== "sym" || (t.value !== "*" && t.value !== "/" && t.value !== "%")) break;
      this.next();
      left = { kind: "binary", op: t.value, left, right: this.parseUnary() };
    }
    return left;
  }

  private parseUnary(): Expr {
    if (this.isSym("-")) {
      this.next();
      return { kind: "unary", op: "-", arg: this.parseUnary() };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): Expr {
    let expr = this.parsePrimary();
    for (;;) {
      if (this.isSym(".")) {
        this.next();
        const name = this.next();
        if (name.type !== "ident") throw new TwigError("Esperava nome de propriedade após o ponto");
        expr = { kind: "member", object: expr, property: { kind: "literal", value: name.value }, computed: false };
        continue;
      }
      if (this.isSym("[")) {
        this.next();
        const prop = this.parseOr();
        this.expectSym("]");
        expr = { kind: "member", object: expr, property: prop, computed: true };
        continue;
      }
      if (this.isSym("(")) {
        this.next();
        const args: Expr[] = [];
        if (!this.isSym(")")) {
          for (;;) {
            args.push(this.parseOr());
            if (this.isSym(",")) {
              this.next();
              continue;
            }
            break;
          }
        }
        this.expectSym(")");
        expr = { kind: "call", callee: expr, args };
        continue;
      }
      if (this.isSym("|")) {
        this.next();
        const name = this.next();
        if (name.type !== "ident") throw new TwigError("Esperava nome de filtro após o pipe");
        const args: Expr[] = [];
        if (this.isSym("(")) {
          this.next();
          if (!this.isSym(")")) {
            for (;;) {
              args.push(this.parseOr());
              if (this.isSym(",")) {
                this.next();
                continue;
              }
              break;
            }
          }
          this.expectSym(")");
        }
        expr = { kind: "filter", input: expr, name: name.value, args };
        continue;
      }
      break;
    }
    return expr;
  }

  private parsePrimary(): Expr {
    const t = this.next();
    if (t.type === "num") return { kind: "literal", value: t.value };
    if (t.type === "str") return { kind: "literal", value: t.value };
    if (t.type === "ident") {
      if (t.value === "true") return { kind: "literal", value: true };
      if (t.value === "false") return { kind: "literal", value: false };
      if (t.value === "null" || t.value === "none") return { kind: "literal", value: null };
      return { kind: "identifier", name: t.value };
    }
    if (t.type === "sym") {
      if (t.value === "(") {
        const inner = this.parseOr();
        this.expectSym(")");
        return inner;
      }
      if (t.value === "[") {
        const items: Expr[] = [];
        if (!this.isSym("]")) {
          for (;;) {
            items.push(this.parseOr());
            if (this.isSym(",")) {
              this.next();
              continue;
            }
            break;
          }
        }
        this.expectSym("]");
        return { kind: "array", items };
      }
      if (t.value === "{") {
        const entries: Array<{ key: string; value: Expr }> = [];
        if (!this.isSym("}")) {
          for (;;) {
            const keyTok = this.next();
            let key: string;
            if (keyTok.type === "ident" || keyTok.type === "str") key = String(keyTok.value);
            else throw new TwigError("Chave de objeto inválida");
            this.expectSym(":");
            entries.push({ key, value: this.parseOr() });
            if (this.isSym(",")) {
              this.next();
              continue;
            }
            break;
          }
        }
        this.expectSym("}");
        return { kind: "object", entries };
      }
    }
    throw new TwigError(`Token inesperado: "${tokenText(t)}"`);
  }
}

function tokenText(t: ExprToken): string {
  return t.type === "num" || t.type === "str" ? String(t.value) : t.value;
}

export function parseExpression(source: string): Expr {
  return new ExpressionParser(source).parse();
}

export interface EvalEnv {
  vars: Record<string, unknown>;
  filters: Record<string, FilterFn>;
  functions: Record<string, TwigFunction>;
}

export type FilterFn = (value: unknown, args: unknown[], env: EvalEnv) => unknown;
export type TwigFunction = (...args: unknown[]) => unknown;

export function evaluate(expr: Expr, env: EvalEnv): unknown {
  switch (expr.kind) {
    case "literal":
      return expr.value;
    case "identifier":
      return env.vars[expr.name];
    case "member": {
      const obj = evaluate(expr.object, env);
      if (obj == null) return undefined;
      const prop = expr.computed ? evaluate(expr.property, env) : (expr.property as { kind: "literal"; value: unknown }).value;
      if (Array.isArray(obj) && typeof prop === "number") return obj[prop];
      if (typeof obj === "string" && prop === "length") return obj.length;
      if (Array.isArray(obj) && prop === "length") return obj.length;
      if (typeof obj === "object" || typeof obj === "function") {
        return (obj as Record<string, unknown>)[String(prop)];
      }
      return undefined;
    }
    case "call": {
      const args = expr.args.map((a) => evaluate(a, env));
      if (expr.callee.kind === "identifier") {
        const fn = env.functions[expr.callee.name];
        if (typeof fn !== "function") throw new TwigError(`Função desconhecida: ${expr.callee.name}`);
        return fn(...args);
      }
      if (expr.callee.kind === "member") {
        const obj = evaluate(expr.callee.object, env);
        const prop = expr.callee.computed
          ? evaluate(expr.callee.property, env)
          : (expr.callee.property as { kind: "literal"; value: unknown }).value;
        const fn = obj == null ? undefined : (obj as Record<string, unknown>)[String(prop)];
        if (typeof fn !== "function") throw new TwigError(`Método desconhecido: ${String(prop)}`);
        return fn.apply(obj, args);
      }
      const fn = evaluate(expr.callee, env);
      if (typeof fn !== "function") throw new TwigError("Tentativa de chamar um valor que não é função");
      return (fn as (...a: unknown[]) => unknown)(...args);
    }
    case "filter": {
      const fn = env.filters[expr.name];
      if (!fn) throw new TwigError(`Filtro desconhecido: ${expr.name}`);
      const value = evaluate(expr.input, env);
      const args = expr.args.map((a) => evaluate(a, env));
      return fn(value, args, env);
    }
    case "unary": {
      if (expr.op === "not") return !isTruthy(evaluate(expr.arg, env));
      if (expr.op === "-") return -toNumber(evaluate(expr.arg, env));
      return undefined;
    }
    case "binary":
      return evaluateBinary(expr.op, expr, env);
    case "array":
      return expr.items.map((item) => evaluate(item, env));
    case "object": {
      const out: Record<string, unknown> = {};
      for (const entry of expr.entries) out[entry.key] = evaluate(entry.value, env);
      return out;
    }
    default:
      return undefined;
  }
}

function evaluateBinary(op: string, expr: Extract<Expr, { kind: "binary" }>, env: EvalEnv): unknown {
  const left = evaluate(expr.left, env);
  if (op === "and") return isTruthy(left) && isTruthy(evaluate(expr.right, env));
  if (op === "or") return isTruthy(left) ? true : isTruthy(evaluate(expr.right, env));
  if (op === "~") return stringify(left) + stringify(evaluate(expr.right, env));
  const right = evaluate(expr.right, env);
  switch (op) {
    case "+":
      return toNumber(left) + toNumber(right);
    case "-":
      return toNumber(left) - toNumber(right);
    case "*":
      return toNumber(left) * toNumber(right);
    case "/":
      return toNumber(left) / toNumber(right);
    case "%":
      return toNumber(left) % toNumber(right);
    case "==":
      return looseEqual(left, right);
    case "!=":
      return !looseEqual(left, right);
    case ">":
      return compare(left, right) > 0;
    case "<":
      return compare(left, right) < 0;
    case ">=":
      return compare(left, right) >= 0;
    case "<=":
      return compare(left, right) <= 0;
    case "in":
      return isIn(left, right);
    default:
      throw new TwigError(`Operador desconhecido: ${op}`);
  }
}

export function toNumber(value: unknown): number {
  if (value == null) return 0;
  if (typeof value === "number") return value;
  if (typeof value === "boolean") return value ? 1 : 0;
  if (typeof value === "string") {
    const n = Number(value);
    return Number.isNaN(n) ? 0 : n;
  }
  const n = Number(value);
  return Number.isNaN(n) ? 0 : n;
}

export function isTruthy(value: unknown): boolean {
  if (value == null || value === false) return false;
  if (typeof value === "number") return value !== 0 && !Number.isNaN(value);
  if (typeof value === "string") return value.length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

export function stringify(value: unknown): string {
  if (value == null) return "";
  if (value === true) return "1";
  if (value === false) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "bigint") return String(value);
  if (Array.isArray(value)) return value.map(stringify).join("");
  return "";
}

function looseEqual(a: unknown, b: unknown): boolean {
  if (a == null && b == null) return true;
  if (typeof a === "number" && typeof b === "string") return a === Number(b);
  if (typeof b === "number" && typeof a === "string") return Number(a) === b;
  return a === b;
}

function compare(a: unknown, b: unknown): number {
  if (typeof a === "number" || typeof b === "number") return toNumber(a) - toNumber(b);
  return stringify(a).localeCompare(stringify(b), "pt-BR");
}

function isIn(needle: unknown, haystack: unknown): boolean {
  if (Array.isArray(haystack)) return haystack.some((item) => looseEqual(item, needle));
  if (typeof haystack === "string") return haystack.includes(stringify(needle));
  if (haystack && typeof haystack === "object") return String(needle) in (haystack as Record<string, unknown>);
  return false;
}