export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Advanced Analytics</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Conversion Funnel</h2>
          <div className="space-y-4">
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Visitors</span>
                <span className="text-sm text-gray-600">10,000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-8">
                <div className="bg-blue-500 h-8 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Signups</span>
                <span className="text-sm text-gray-600">2,500 (25%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-8">
                <div className="bg-blue-500 h-8 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Trial Started</span>
                <span className="text-sm text-gray-600">1,500 (60%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-8">
                <div className="bg-blue-500 h-8 rounded-full" style={{ width: '50%' }}></div>
              </div>
            </div>
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Paid Conversion</span>
                <span className="text-sm text-gray-600">450 (30%)</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-8">
                <div className="bg-green-500 h-8 rounded-full" style={{ width: '25%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Top Sources</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Organic Search</span>
              <span className="text-sm font-semibold">45%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Direct</span>
              <span className="text-sm font-semibold">28%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Social Media</span>
              <span className="text-sm font-semibold">15%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Referral</span>
              <span className="text-sm font-semibold">12%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Cohort Analysis</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cohort</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Users</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Week 1</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Week 2</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Week 3</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Week 4</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Jan 2024</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1,250</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">85%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">72%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">65%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">58%</td>
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Feb 2024</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">1,580</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">88%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">75%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">68%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">-</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
