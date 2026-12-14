export default function RoutingConvention() {
  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Routing Convention</h1>

      <table className="w-full border-collapse border border-gray-400 text-left">
        <thead>
          <tr>
            <th className="border border-gray-400 px-4 py-2">Convention</th>
            <th className="border border-gray-400 px-4 py-2">Meaning</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border border-gray-400 px-4 py-2">
              <code>(folderName)</code>
            </td>
            <td className="border border-gray-400 px-4 py-2">
              Route groups organize related routes and layouts without adding
              their folder names to the URL.
            </td>
          </tr>

          <tr>
            <td className="border border-gray-400 px-4 py-2">
              <code>_folderName</code>
            </td>
            <td className="border border-gray-400 px-4 py-2">
              Private folders are excluded from routing.
            </td>
          </tr>

          <tr>
            <td className="border border-gray-400 px-4 py-2">
              <code>@folderName</code>
            </td>
            <td className="border border-gray-400 px-4 py-2">
              Slots display independently navigable route sections within the
              same layout.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
