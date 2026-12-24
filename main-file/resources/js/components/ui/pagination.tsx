import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { router } from "@inertiajs/react";
import { useTranslation } from 'react-i18next';

interface PaginationProps {
  data: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
  };
  routeName?: string;
  filters?: Record<string, any>;
  onPageChange?: (page: number) => void;
}

export function Pagination({ data, routeName, filters = {}, onPageChange }: PaginationProps) {
  const { t } = useTranslation();
  const { current_page, last_page, per_page, total } = data;
  const safeTotal = Math.max(0, total || 0);
  const safeLastPage = Math.max(1, last_page || 1);
  const safeCurrentPage = Math.min(Math.max(1, current_page || 1), safeLastPage);
  const from = safeTotal === 0 ? 0 : (data.from ?? (safeCurrentPage - 1) * per_page + 1);
  const to = safeTotal === 0 ? 0 : (data.to ?? Math.min(safeCurrentPage * per_page, safeTotal));

  const goToPage = (page: number) => {
    const nextPage = Math.max(1, Math.min(page, safeLastPage));
    if (nextPage === safeCurrentPage) return;
    if (onPageChange) {
      onPageChange(nextPage);
    } else if (routeName) {
      router.get(route(routeName), { ...filters, page: nextPage, per_page }, {
        preserveState: true,
        replace: true
      });
    }
  };

  const renderPageNumbers = () => {
    const pages = [];
    const showPages = 5;
    let startPage = Math.max(1, safeCurrentPage - Math.floor(showPages / 2));
    let endPage = Math.min(safeLastPage, startPage + showPages - 1);

    if (endPage - startPage + 1 < showPages) {
      startPage = Math.max(1, endPage - showPages + 1);
    }

    if (startPage > 1) {
      pages.push(
        <Button key={1} variant="outline" size="sm" aria-label={`${t('Page')} 1`} onClick={() => goToPage(1)}>
          1
        </Button>
      );
      if (startPage > 2) {
        pages.push(<MoreHorizontal key="start-ellipsis" className="h-4 w-4" aria-hidden="true" />);
      }
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={i === safeCurrentPage ? "default" : "outline"}
          size="sm"
          aria-label={`${t('Page')} ${i}`}
          aria-current={i === safeCurrentPage ? "page" : undefined}
          onClick={() => goToPage(i)}
        >
          {i}
        </Button>
      );
    }

    if (endPage < safeLastPage) {
      if (endPage < safeLastPage - 1) {
        pages.push(<MoreHorizontal key="end-ellipsis" className="h-4 w-4" aria-hidden="true" />);
      }
      pages.push(
        <Button key={safeLastPage} variant="outline" size="sm" aria-label={`${t('Page')} ${safeLastPage}`} onClick={() => goToPage(safeLastPage)}>
          {safeLastPage}
        </Button>
      );
    }

    return pages;
  };

  return (
    <nav aria-label={t('Pagination')} className="flex flex-col items-center justify-between gap-3 px-2 py-4 sm:flex-row">
      <div className="text-xs text-muted-foreground tabular-nums sm:text-sm" aria-live="polite">
        {safeTotal === 0
          ? `${t('Showing')} 0 ${t('of')} 0 ${t('results')}`
          : `${t('Showing')} ${from} ${t('to')} ${to} ${t('of')} ${safeTotal} ${t('results')}`}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1 sm:space-x-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => goToPage(safeCurrentPage - 1)}
          disabled={safeCurrentPage <= 1}
          className="h-8"
        >
          <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span className="hidden sm:inline">{t('Previous')}</span>
        </Button>
        {renderPageNumbers()}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => goToPage(safeCurrentPage + 1)}
          disabled={safeCurrentPage >= safeLastPage}
          className="h-8"
        >
          <span className="hidden sm:inline">{t('Next')}</span>
          <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  );
}