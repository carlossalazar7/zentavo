import { Expense } from '../types';

const pad = (n: number) => String(n).padStart(2, '0');

/** Fecha local YYYY-MM-DD (toISOString usa UTC y adelanta el día por la noche). */
export function todayLocal(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function currentMonth(d: Date = new Date()): string {
  return todayLocal(d).slice(0, 7);
}

function monthIndex(yyyyMm: string): number {
  const [y, m] = yyyyMm.split('-').map(Number);
  return y * 12 + (m - 1);
}

/**
 * Gastos que cuentan en un mes: los fechados en ese mes, más los recurrentes
 * y las cuotas pendientes registradas en meses anteriores.
 * No modifica lo guardado; las proyecciones se calculan al vuelo.
 */
export function expensesForMonth(expenses: Expense[], month: string = currentMonth()): Expense[] {
  const target = monthIndex(month);
  const keyOf = (e: Expense) =>
    [e.title.trim().toLowerCase(), e.category, e.isInstallment ? e.totalInstallments : ''].join('|');

  const inMonth = expenses.filter((e) => e.date.startsWith(month));
  const seen = new Set(inMonth.map(keyOf));

  const projected: Expense[] = [];
  const previous = expenses
    .filter((e) => e.date && monthIndex(e.date.slice(0, 7)) < target)
    .sort((a, b) => b.date.localeCompare(a.date));

  for (const e of previous) {
    const key = keyOf(e);
    if (seen.has(key)) continue;
    seen.add(key); // solo manda el registro más reciente

    if (e.isInstallment) {
      const number = (e.installmentNumber || 1) + target - monthIndex(e.date.slice(0, 7));
      if (number <= (e.totalInstallments || 1)) projected.push({ ...e, installmentNumber: number });
    } else if (e.isRecurring) {
      projected.push(e);
    }
  }

  return [...inMonth, ...projected];
}
