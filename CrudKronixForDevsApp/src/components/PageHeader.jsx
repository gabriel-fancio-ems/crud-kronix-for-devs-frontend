// Cabeçalho comum das páginas. Recebe textos pela propriedade e permite um
// elemento opcional à direita, como o contador de medicamentos.
function PageHeader({ eyebrow, title, description, trailing }) {
  return (
    <header className="mx-auto mb-4.5 flex max-w-[1440px] items-start justify-between gap-5 md:mb-6 md:items-end">
      <div>
        <p className="mb-2 text-[10px] font-bold tracking-wider text-slate-900 dark:text-slate-300">
          {eyebrow}
        </p>
        <h1 className="text-[clamp(26px,3vw,32px)] leading-tight font-bold tracking-tight text-slate-800 dark:text-white">
          {title}
        </h1>
        <p className="mt-2 text-[13px] text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      {trailing}
    </header>
  );
}

export default PageHeader;
