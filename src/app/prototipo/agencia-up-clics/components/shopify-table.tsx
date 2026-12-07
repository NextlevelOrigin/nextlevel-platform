"use client";

import { ReactNode } from "react";

interface Column {
  key: string;
  label: string;
  width?: string;
}

interface ShopifyTableProps {
  columns: Column[];
  data: Record<string, ReactNode>[];
  actions?: (row: Record<string, ReactNode>) => ReactNode;
  emptyMessage?: string;
}

export function ShopifyTable({ columns, data, actions, emptyMessage }: ShopifyTableProps) {
  if (data.length === 0) {
    return (
      <div className="shop-empty-state">
        <div className="icon">📋</div>
        <div className="title">{emptyMessage || "Nenhum item encontrado"}</div>
        <div className="description">Ajuste os filtros ou adicione novos itens.</div>
      </div>
    );
  }

  return (
    <div className="shop-table-container">
      <table className="shop-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={{ width: col.width }}>
                {col.label}
              </th>
            ))}
            {actions && <th style={{ width: "120px" }}>Ações</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col.key}>{row[col.key]}</td>
              ))}
              {actions && (
                <td>
                  <div className="shop-table-row-actions">{actions(row)}</div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
