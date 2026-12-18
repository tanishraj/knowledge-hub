type HeaderOptionsTableProps = {
  title?: string;
  columns?: readonly string[];
  rows: readonly (readonly string[])[];
  sourceUrl: string;
};

export default function HeaderOptionsTable({
  title = "Header options",
  columns = ["Option", "Behaviour", "Notes"],
  rows,
  sourceUrl,
}: HeaderOptionsTableProps) {
  return (
    <section className="min-w-0 space-y-3">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col" className="border border-gray-300 p-3">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                {row.map((cell, index) => (
                  <td key={index} className="border border-gray-300 p-3 align-top">
                    {index === 0 ? <code>{cell}</code> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        See the{" "}
        <a href={sourceUrl} className="text-blue-500 underline">
          reference documentation
        </a>
        .
      </p>
    </section>
  );
}
