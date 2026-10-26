// Combinações de classes Tailwind usadas em mais de um componente. Centralizar
// aqui evita repetir strings longas e garante o mesmo visual em todas as telas.
// Classes usadas em um único lugar ficam direto no JSX do componente.

export const card =
  'mx-auto mb-3.5 max-w-[1440px] rounded-xl border border-slate-200 bg-white px-4 py-[18px] shadow-sm md:mb-5 md:px-6 md:py-6 dark:border-slate-800 dark:bg-slate-900';

export const sectionHeading = 'mb-5 flex items-start justify-between gap-4 md:items-center';

export const sectionTitle = 'text-base font-semibold text-slate-800 dark:text-slate-100';

export const sectionDescription = 'mt-1 text-xs text-slate-400';

export const button =
  'inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-2 rounded-md border border-transparent px-3.5 text-xs font-semibold no-underline transition-colors disabled:cursor-wait disabled:opacity-65';

export const buttonPrimary = `${button} bg-brand-blue text-white hover:enabled:bg-brand-red-dark dark:bg-sky-700 dark:hover:enabled:bg-brand-red-dark`;

export const buttonSecondary = `${button} border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700`;

export const formGrid = 'grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-4';

export const field =
  'flex min-w-0 flex-col gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300';

export const fieldHint = 'text-[11px] font-normal text-slate-400';

export const input =
  'h-[39px] w-full rounded-md border border-slate-200 bg-white px-3 text-[13px] text-slate-800 outline-none transition focus:border-red-400 focus:ring-3 focus:ring-red-400/15 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100';

export const formActions = 'mt-5 flex justify-end';

export const messageError =
  'mt-3 rounded-md bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-950/50 dark:text-red-300';

export const messageSuccess =
  'mt-3 rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300';

export const countBadge =
  'whitespace-nowrap rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400';

export const searchField =
  'flex h-[37px] w-full items-center gap-2 rounded-md border border-slate-200 px-2.5 text-slate-400 transition focus-within:border-red-400 focus-within:ring-3 focus-within:ring-red-400/15 md:w-[min(260px,38%)] dark:border-slate-700';

export const searchInput =
  'w-full border-0 bg-transparent text-xs text-slate-700 outline-none dark:text-slate-200';

export const tableWrap = 'w-full overflow-x-auto';

export const table = 'w-full border-collapse whitespace-nowrap text-left';

// Tabelas: o variante "*:" aplica o estilo a todas as células (filhos diretos)
// da linha, evitando repetir className em cada <th> e <td>.
export const tableHeadRow =
  '*:h-10 *:border-b *:border-slate-200 *:bg-slate-50 *:px-3 *:text-[10px] *:font-bold *:uppercase *:tracking-wide *:text-slate-500 first:*:rounded-tl-md last:*:rounded-tr-md dark:*:border-slate-800 dark:*:bg-slate-800/60 dark:*:text-slate-400';

export const tableRow =
  '*:h-[51px] *:border-b *:border-slate-100 *:px-3 *:text-xs *:text-slate-500 last:*:border-b-0 dark:*:border-slate-800 dark:*:text-slate-400';

export const sortButton =
  'inline-flex cursor-pointer items-center gap-1.5 bg-transparent [&>span]:text-[13px] [&>span]:text-slate-400';

export const cellHighlight = 'font-semibold text-slate-700! dark:text-slate-100!';

export const emptyState = 'h-[110px] text-center text-slate-400!';

export const rowActions = 'flex items-center gap-3';

export const textAction =
  'cursor-pointer bg-transparent py-0.5 text-[11px] font-semibold text-red-700 hover:underline dark:text-red-400';

export const textActionDanger = `${textAction} text-red-600! dark:text-red-400!`;

export const tableFooter =
  'border-t border-slate-100 pt-3 text-[11px] text-slate-400 dark:border-slate-800';
