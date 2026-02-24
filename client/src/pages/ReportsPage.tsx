import { useQuery } from '@tanstack/react-query';
import { reportsApi } from '../api';

export default function ReportsPage() {
  const { data: reports } = useQuery({
    queryKey: ['reports'],
    queryFn: reportsApi.list,
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Create Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Revenue Report</h3>
            <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded">Monthly</span>
          </div>
          <p className="text-sm text-gray-600 mb-4">Comprehensive revenue breakdown by source, product, and region</p>
          <div className="flex space-x-2">
            <button className="text-sm text-blue-600 hover:text-blue-700">View</button>
            <button className="text-sm text-gray-600 hover:text-gray-700">Export PDF</button>
            <button className="text-sm text-gray-600 hover:text-gray-700">Export Excel</button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">User Engagement</h3>
            <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded">Weekly</span>
          </div>
          <p className="text-sm text-gray-600 mb-4">Track user activity, retention, and engagement metrics</p>
          <div className="flex space-x-2">
            <button className="text-sm text-blue-600 hover:text-blue-700">View</button>
            <button className="text-sm text-gray-600 hover:text-gray-700">Export PDF</button>
            <button className="text-sm text-gray-600 hover:text-gray-700">Export Excel</button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Conversion Funnel</h3>
            <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded">Real-time</span>
          </div>
          <p className="text-sm text-gray-600 mb-4">Monitor conversion rates across all customer touchpoints</p>
          <div className="flex space-x-2">
            <button className="text-sm text-blue-600 hover:text-blue-700">View</button>
            <button className="text-sm text-gray-600 hover:text-gray-700">Export PDF</button>
            <button className="text-sm text-gray-600 hover:text-gray-700">Export Excel</button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Saved Reports</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reports?.map((report: any) => (
                <tr key={report.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {report.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {report.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(report.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                    <button className="text-blue-600 hover:text-blue-700">View</button>
                    <button className="text-gray-600 hover:text-gray-700">Edit</button>
                    <button className="text-red-600 hover:text-red-700">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
