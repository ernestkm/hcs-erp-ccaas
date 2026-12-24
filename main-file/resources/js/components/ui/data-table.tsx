import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader } from './card';
import { Input } from './input';
import { Button } from './button';
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';
import { ArrowUpDown, ArrowUp, ArrowDown, Search, ChevronLeft, ChevronRight, Calendar, Inbox } from "lucide-react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { formatDate } from '@/utils/helpers';

export interface Column<T = any> {
  key: string;
  header: string;
  sortable?: boolean;
  type?: 'date' | string;
  render?: (value: any, row: T, index: number) => React.ReactNode;
  className?: string;
}

export interface DataTableProps<T = any> {
  data: T[];
  columns: Column<T>[];
  onSort?: (key: string) => void;
  sortKey?: string;
  sortDirection?: 'asc' | 'desc';
  emptyState?: React.ReactNode;
  className?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  pageSize?: number;
  showPagination?: boolean;
  rowProps?: (row: T, index: number) => React.HTMLAttributes<HTMLTableRowElement>;
  renderExpandedRow?: (row: T, index: number) => React.ReactNode;
  expandedRows?: Set<any> | any[];
  onToggleExpand?: (row: T, index: number) => void;
}

export function DataTable<T = any>({
  data,
  columns,
  onSort,
  sortKey,
  sortDirection,
  emptyState,
  className,
  searchable = false,
  searchPlaceholder = "Search...",
  pageSize = 10,
  showPagination = false,
  rowProps,
  renderExpandedRow,
  expandedRows,
  onToggleExpand
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [internalExpandedRows, setInternalExpandedRows] = useState<Set<any>>(new Set());
  const isMobile = useIsMobile();

  const isRowExpanded = (row: T, index: number) => {
    const rowId = (row as any).id ?? index;
    if (expandedRows) {
      if (expandedRows instanceof Set) {
        return expandedRows.has(rowId);
      }
      if (Array.isArray(expandedRows)) {
        return expandedRows.includes(rowId);
      }
    }
    return internalExpandedRows.has(rowId);
  };
  
  const getSortIcon = (field: string) => {
      if (sortKey !== field) return <ArrowUpDown className="h-4 w-4" />;
      return sortDirection === 'asc' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />;
  };

  const handleSort = (key: string, sortable?: boolean) => {
    if (sortable && onSort) {
      onSort(key);
    }
  };

  const renderCellContent = (column: Column<T>, row: T, index: number) => {
    const value = (row as any)[column.key];

    if (column.render) {
      return column.render(value, row, index);
    }

    if (column.type === 'date') {
      if (!value) return '-';
      return (
        <div className="flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-300 whitespace-nowrap">
          <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
          <span>{formatDate(value)}</span>
        </div>
      );
    }

    return value ?? '-';
  };

  const filteredData = useMemo(() => {
    // Ensure data is always an array
    const safeData = Array.isArray(data) ? data : [];
    if (!searchable || !searchTerm) return safeData;
    return safeData.filter((row: any) => 
      columns.some(column => {
        const value = row[column.key];
        return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
      })
    );
  }, [data, searchTerm, columns, searchable]);

  const totalPages = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    if (!showPagination) return filteredData;
    const startIndex = (safeCurrentPage - 1) * pageSize;
    return filteredData.slice(startIndex, startIndex + pageSize);
  }, [filteredData, safeCurrentPage, pageSize, showPagination]);

  const handlePageChange = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  return (
    <Card className={className}>
      {searchable && (
        <CardHeader className="pb-3">
          <div className="relative" role="search">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              aria-label={searchPlaceholder}
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-9"
            />
          </div>
        </CardHeader>
      )}
      <CardContent className="p-0">
        <div className="w-full border-0">
        <table
          className="w-full min-w-full caption-bottom text-sm"
          style={{ minWidth: isMobile ? Math.max(560, columns.length * 140) : '100%' }}
        >
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead
                  key={column.key}
                  aria-sort={
                    column.sortable && sortKey === column.key
                      ? sortDirection === 'asc' ? 'ascending' : 'descending'
                      : undefined
                  }
                  className={cn(column.className || '')}
                >
                  {column.sortable ? (
                    <button
                      type="button"
                      onClick={() => handleSort(column.key, column.sortable)}
                      className="inline-flex w-full cursor-pointer items-center gap-1.5 rounded-sm text-left uppercase tracking-wider transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
                    >
                      <span>{column.header}</span>
                      {getSortIcon(column.key)}
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1.5">{column.header}</span>
                  )}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.length > 0 ? (
              paginatedData.map((row, index) => {
                const rowId = (row as any).id ?? index;
                const isExpanded = isRowExpanded(row, index);
                return (
                  <React.Fragment key={rowId}>
                    <TableRow
                      {...(rowProps ? rowProps(row, index) : {})}
                    >
                      {columns.map((column) => (
                        <TableCell key={column.key} className={column.className}>
                          {renderCellContent(column, row, index)}
                        </TableCell>
                      ))}
                    </TableRow>
                    {renderExpandedRow && isExpanded && (
                      <TableRow className="hover:bg-transparent">
                        <TableCell colSpan={columns.length} className="p-0 border-t-0">
                          {renderExpandedRow(row, index)}
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                );
              })
            ) : (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={columns.length} className="h-32 text-center">
                  {emptyState || (
                    <div className="flex flex-col items-center justify-center gap-2 text-center">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-muted text-muted-foreground">
                        <Inbox className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <p className="text-sm font-medium text-foreground">
                        {searchTerm ? 'No results found' : 'No data available'}
                      </p>
                      {searchTerm && (
                        <p className="text-xs text-muted-foreground">
                          Try a different search term or clear the filter.
                        </p>
                      )}
                    </div>
                  )}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </table>
        </div>
      </CardContent>
      {showPagination && totalPages > 1 && (
        <CardContent className="border-t border-border/60 pt-3 sm:pt-3">
          <nav aria-label="Table pagination" className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground tabular-nums sm:text-sm" aria-live="polite">
              Showing {((safeCurrentPage - 1) * pageSize) + 1} to {Math.min(safeCurrentPage * pageSize, filteredData.length)} of {filteredData.length} results
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(safeCurrentPage - 1)}
                disabled={safeCurrentPage === 1}
                aria-label="Previous page"
                className="px-2 sm:px-3"
              >
                <ChevronLeft className="h-4 w-4 sm:mr-1" />
                <span className="hidden sm:inline">Previous</span>
              </Button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(page =>
                    page === 1 ||
                    page === totalPages ||
                    (page >= safeCurrentPage - 1 && page <= safeCurrentPage + 1)
                  )
                  .map((page, index, array) => (
                    <React.Fragment key={page}>
                      {index > 0 && array[index - 1] !== page - 1 && (
                        <span key={`ellipsis-${page}`} className="px-1.5 text-muted-foreground" aria-hidden="true">...</span>
                      )}
                      <Button
                        type="button"
                        variant={safeCurrentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => handlePageChange(page)}
                        aria-label={`Page ${page}`}
                        aria-current={safeCurrentPage === page ? "page" : undefined}
                        className="h-8 w-8 p-0"
                      >
                        {page}
                      </Button>
                    </React.Fragment>
                  ))
                }
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(safeCurrentPage + 1)}
                disabled={safeCurrentPage === totalPages}
                aria-label="Next page"
                className="px-2 sm:px-3"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="h-4 w-4 sm:ml-1" />
              </Button>
            </div>
          </nav>
        </CardContent>
      )}
    </Card>
  );
}