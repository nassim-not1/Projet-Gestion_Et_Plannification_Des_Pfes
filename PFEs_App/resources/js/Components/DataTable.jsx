import {
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    Search,
} from 'lucide-react';
import { useMemo, useState } from 'react';

function stringify(value) {
    if (value === null || value === undefined) {
        return '';
    }

    return String(value).toLowerCase();
}

function getCellValue(column, row) {
    if (column.searchValue) {
        return column.searchValue(row);
    }

    return row[column.key];
}

function compareValues(a, b) {
    if (a === b) {
        return 0;
    }

    if (a === null || a === undefined) {
        return -1;
    }

    if (b === null || b === undefined) {
        return 1;
    }

    if (typeof a === 'number' && typeof b === 'number') {
        return a - b;
    }

    return String(a).localeCompare(String(b), 'fr', { numeric: true, sensitivity: 'base' });
}

export default function DataTable({
    columns,
    rows = [],
    empty = 'Aucune donnée disponible.',
    getKey,
    searchPlaceholder = 'Rechercher...',
    initialPageSize = 10,
}) {
    const safeRows = Array.isArray(rows) ? rows : [];
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState(null);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(initialPageSize);

    const filteredRows = useMemo(() => {
        const needle = query.trim().toLowerCase();

        if (!needle) {
            return safeRows;
        }

        const searchableColumns = columns.filter((column) => column.searchable !== false);

        return safeRows.filter((row) => searchableColumns.some((column) => (
            stringify(getCellValue(column, row)).includes(needle)
        )));
    }, [columns, query, safeRows]);

    const sortedRows = useMemo(() => {
        if (!sort) {
            return filteredRows;
        }

        const column = columns.find((item) => item.key === sort.key);

        if (!column) {
            return filteredRows;
        }

        return [...filteredRows].sort((left, right) => {
            const leftValue = column.sortValue ? column.sortValue(left) : getCellValue(column, left);
            const rightValue = column.sortValue ? column.sortValue(right) : getCellValue(column, right);
            const result = compareValues(leftValue, rightValue);

            return sort.direction === 'asc' ? result : -result;
        });
    }, [columns, filteredRows, sort]);

    const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
    const currentPage = Math.min(page, totalPages);
    const start = (currentPage - 1) * pageSize;
    const visibleRows = sortedRows.slice(start, start + pageSize);
    const canPaginate = sortedRows.length > pageSize || currentPage > 1;

    const updateQuery = (value) => {
        setQuery(value);
        setPage(1);
    };

    const updateSort = (column) => {
        if (column.sortable === false) {
            return;
        }

        setSort((current) => {
            if (current?.key !== column.key) {
                return { key: column.key, direction: 'asc' };
            }

            if (current.direction === 'asc') {
                return { key: column.key, direction: 'desc' };
            }

            return null;
        });
        setPage(1);
    };

    const updatePageSize = (value) => {
        setPageSize(Number(value));
        setPage(1);
    };

    return (
        <div className="data-table-wrap">
            <div className="table-toolbar">
                <label className="table-search">
                    <Search size={17} />
                    <span className="sr-only">Rechercher dans le tableau</span>
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => updateQuery(event.target.value)}
                        placeholder={searchPlaceholder}
                    />
                </label>
                <span className="table-count">
                    {sortedRows.length} / {safeRows.length} ligne{safeRows.length > 1 ? 's' : ''}
                </span>
            </div>

            <div className="table-shell">
                <table className="data-table">
                    <thead>
                        <tr>
                            {columns.map((column) => {
                                const isSorted = sort?.key === column.key;
                                const SortIcon = isSorted
                                    ? sort.direction === 'asc' ? ArrowUp : ArrowDown
                                    : ArrowUpDown;

                                return (
                                    <th
                                        key={column.key}
                                        aria-sort={isSorted ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}
                                    >
                                        {column.sortable === false ? (
                                            column.label
                                        ) : (
                                            <button type="button" className="table-th-button" onClick={() => updateSort(column)}>
                                                <span>{column.label}</span>
                                                <SortIcon size={14} />
                                            </button>
                                        )}
                                    </th>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {visibleRows.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="empty-cell">
                                    {query ? 'Aucun résultat ne correspond à la recherche.' : empty}
                                </td>
                            </tr>
                        ) : visibleRows.map((row, index) => (
                            <tr key={getKey ? getKey(row, start + index) : start + index}>
                                {columns.map((column) => (
                                    <td key={column.key}>
                                        {column.render ? column.render(row, start + index) : row[column.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {canPaginate && (
                <div className="table-pagination">
                    <label>
                        <span>Lignes</span>
                        <select value={pageSize} onChange={(event) => updatePageSize(event.target.value)}>
                            {[5, 10, 25, 50].map((size) => (
                                <option key={size} value={size}>{size}</option>
                            ))}
                        </select>
                    </label>

                    <div className="pagination-actions" aria-label="Pagination">
                        <button type="button" className="pagination-button" onClick={() => setPage(1)} disabled={currentPage === 1} aria-label="Première page">
                            <ChevronsLeft size={16} />
                        </button>
                        <button type="button" className="pagination-button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={currentPage === 1} aria-label="Page précédente">
                            <ChevronLeft size={16} />
                        </button>
                        <span>Page {currentPage} / {totalPages}</span>
                        <button type="button" className="pagination-button" onClick={() => setPage((value) => Math.min(totalPages, value + 1))} disabled={currentPage === totalPages} aria-label="Page suivante">
                            <ChevronRight size={16} />
                        </button>
                        <button type="button" className="pagination-button" onClick={() => setPage(totalPages)} disabled={currentPage === totalPages} aria-label="Dernière page">
                            <ChevronsRight size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
