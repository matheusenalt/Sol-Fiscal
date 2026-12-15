import type { BatchWorkItem } from '../core/types';
export type SummaryRow = {
  Código: string;
  Produto: string;
  NCM: string;
  cClassTrib: string;
};

export function toSummaryRows(items: BatchWorkItem[]): SummaryRow[] {
  return items.map((item) => ({
    Código: item.row.codigo || '',
    Produto: item.row.descricao || '',
    NCM: digits(item.result.resolved.ncm?.codigo || ''),
    cClassTrib: item.result.status === 'validado'
      ? digits(item.result.resolved.cClassTrib?.codigo || item.row.cClassTrib || '')
      : '',
  }));
}

function digits(value: string): string { return String(value || '').replace(/\D/g, ''); }
