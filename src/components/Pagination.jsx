const Pagination = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <button
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
        className="rounded-full border border-forest-200 px-4 py-2 text-sm font-medium text-forest-700 disabled:opacity-40 dark:border-forest-700 dark:text-sand-100"
      >
        Prev
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={`h-9 w-9 rounded-full text-sm font-semibold transition ${
            p === page
              ? 'bg-forest-700 text-sand-50'
              : 'border border-forest-200 text-forest-700 dark:border-forest-700 dark:text-sand-100'
          }`}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
        className="rounded-full border border-forest-200 px-4 py-2 text-sm font-medium text-forest-700 disabled:opacity-40 dark:border-forest-700 dark:text-sand-100"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
