export default function RoutingConvention() {
  return (
    <div className="flex flex-col gap-4 container mx-auto">
      <h1 className="text-2xl font-bold">Intercepting Routes</h1>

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
              <code>(.)</code>
            </td>
            <td className="border border-gray-400 px-4 py-2">
              Match a route at the same segment level
            </td>
          </tr>

          <tr>
            <td className="border border-gray-400 px-4 py-2">
              <code>(..)</code>
            </td>
            <td className="border border-gray-400 px-4 py-2">
              Match one segment level above
            </td>
          </tr>

          <tr>
            <td className="border border-gray-400 px-4 py-2">
              <code>(..)(..)</code>
            </td>
            <td className="border border-gray-400 px-4 py-2">
              Match two segment levels above
            </td>
          </tr>

          <tr>
            <td className="border border-gray-400 px-4 py-2">
              <code>(...)</code>
            </td>
            <td className="border border-gray-400 px-4 py-2">
              Match from the root app directory
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
