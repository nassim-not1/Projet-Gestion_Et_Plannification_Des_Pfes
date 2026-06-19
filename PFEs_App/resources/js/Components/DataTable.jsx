export default function DataTable({ columns, rows = [], empty = 'Aucune donnee disponible.', getKey }) {
    const safeRows = Array.isArray(rows) ? rows : [];

    return (
        <div className="table-shell">
            <table className="data-table">
                <thead>
                    <tr>
                        {columns.map((column) => (
                            <th key={column.key}>{column.label}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {safeRows.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length} className="empty-cell">
                                {empty}
                            </td>
                        </tr>
                    ) : safeRows.map((row, index) => (
                        <tr key={getKey ? getKey(row, index) : index}>
                            {columns.map((column) => (
                                <td key={column.key}>
                                    {column.render ? column.render(row, index) : row[column.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
