import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, FolderKanban, Activity, Users, CheckCircle, FileOutput, FileUp } from 'lucide-react';

const stats = [
  { name: 'Total Projects', value: '12', icon: FolderKanban },
  { name: 'Active Projects', value: '3', icon: Activity },
  { name: 'Total Leads Generated', value: '4,209', icon: Users },
  { name: 'Leads in Review', value: '142', icon: CheckCircle },
  { name: 'Leads Kept', value: '891', icon: FileOutput },
  { name: 'Final Exports', value: '24', icon: FileUp },
];

const projects = [
  { id: '1', name: 'Dallas Q3 Push', city: 'Dallas', state: 'TX', date: '2026-08-01', leads: 450, kept: 120, status: 'COMPLETED' },
  { id: '2', name: 'Fort Worth Weeds', city: 'Fort Worth', state: 'TX', date: '2026-08-05', leads: 142, kept: 0, status: 'REVIEW_READY' },
  { id: '3', name: 'Austin Pilot', city: 'Austin', state: 'TX', date: '2026-08-08', leads: 0, kept: 0, status: 'PROCESSING' },
];

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    UPLOADING: 'bg-gray-100 text-gray-800',
    PROCESSING: 'bg-blue-100 text-blue-800',
    REVIEW_READY: 'bg-yellow-100 text-yellow-800',
    EXPORTED_STAGE1: 'bg-purple-100 text-purple-800',
    SKIPTRACE_UPLOADED: 'bg-indigo-100 text-indigo-800',
    COMPLETED: 'bg-green-100 text-green-800',
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status] || styles.UPLOADING}`}>
      {status.replace('_', ' ')}
    </span>
  );
};

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Overview of your lead generation engine.</p>
        </div>
        <Link
          to="/projects/new"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all hover:scale-105"
        >
          <Plus className="-ml-0.5 h-5 w-5" aria-hidden="true" />
          New Project
        </Link>
      </div>

      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative overflow-hidden rounded-xl bg-white px-4 pb-12 pt-5 shadow-sm border border-gray-100 sm:px-6 sm:pt-6 hover:shadow-md transition-shadow"
          >
            <dt>
              <div className="absolute rounded-md bg-primary/10 p-3">
                <item.icon className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-gray-500">{item.name}</p>
            </dt>
            <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
              <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
            </dd>
          </div>
        ))}
      </dl>

      <div className="bg-white shadow-sm border border-gray-100 rounded-xl overflow-hidden">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 bg-gray-50/50">
          <h3 className="text-base font-semibold leading-6 text-gray-900">Recent Projects</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-white">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Project Name</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Location</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Created</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Leads</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Status</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
              {projects.map((project) => (
                <tr key={project.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                    {project.name}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {project.city}, {project.state}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {project.date}
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    {project.leads} <span className="text-gray-400">({project.kept} kept)</span>
                  </td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                    <StatusBadge status={project.status} />
                  </td>
                  <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                    {project.status === 'REVIEW_READY' ? (
                      <Link to={`/projects/${project.id}/leads`} className="text-primary hover:text-primary/80 opacity-0 group-hover:opacity-100 transition-opacity">
                        Review Leads<span className="sr-only">, {project.name}</span>
                      </Link>
                    ) : project.status === 'COMPLETED' ? (
                      <Link to={`/projects/${project.id}/export`} className="text-primary hover:text-primary/80 opacity-0 group-hover:opacity-100 transition-opacity">
                        View Export<span className="sr-only">, {project.name}</span>
                      </Link>
                    ) : null}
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
