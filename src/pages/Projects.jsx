import React, { useState, useEffect } from 'react'
import { apiFetch } from '../api'
import Project360Viewer from '../components/Project360Viewer'
import { indiaStates } from '../constants/indiaStates'
import { biharDistricts } from '../constants/biharDistricts'

const stateLevelSchemes = ["State Scheme A", "State Scheme B"];
const districtLevelSchemes = ["District Scheme A", "District Scheme B"];
const blockLevelSchemes = ["Block Scheme A", "Block Scheme B"];
const panchayatLevelSchemes = ["Panchayat Scheme A", "Panchayat Scheme B"];

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [filteredProjects, setFilteredProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState({
    projectLevel: '',
    state: '',
    district: '',
    block: '',
    village: '',
    scheme: '',
    status: ''
  })
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeTab, setActiveTab] = useState('Overview')

  // Fetch projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true)
        const response = await apiFetch('/public/projects')
        if (!response.ok) {
          throw new Error('Failed to fetch projects')
        }
        const data = await response.json()
        setProjects(data)
        setFilteredProjects(data)
      } catch (error) {
        console.error('Error fetching projects:', error)
        // Use mock data if API fails
        setProjects(mockProjects)
        setFilteredProjects(mockProjects)
      } finally {
        setLoading(false)
      }
    }

    const mockProjects = [
      {
        id: 1,
        name: 'Rural Road Construction',
        startDate: '2023-01-15',
        endDate: '2023-12-15',
        budget: '₹50,00,000',
        progress: 75,
        priority: 'High',
        projectLevel: 'State',
        state: 'Uttar Pradesh',
        district: 'Agra',
        block: 'Block A',
        village: 'Village A1',
        scheme: 'State Scheme A',
        status: 'Running',
        description: 'Construction of 10km rural road connecting villages.',
        photos: ['photo1.jpg', 'photo2.jpg'], // Placeholder
        fundTimeline: [
          { date: '2023-01-15', amount: '₹10,00,000' },
          { date: '2023-04-15', amount: '₹15,00,000' },
          { date: '2023-07-15', amount: '₹15,00,000' },
          { date: '2023-10-15', amount: '₹10,00,000' }
        ],
        milestones: [
          { name: 'Site Preparation', completed: true },
          { name: 'Foundation Work', completed: true },
          { name: 'Road Laying', completed: false },
          { name: 'Finishing', completed: false }
        ],
        contractor: { name: 'ABC Construction', phone: '+91-9876543210', email: 'abc@contractor.com' },
        complaints: [
          { id: 1, description: 'Delay in material delivery', status: 'Resolved' },
          { id: 2, description: 'Quality issues in foundation', status: 'Pending' }
        ],
        comments: [
          { id: 1, author: 'District Officer', date: '2023-11-20', text: 'Excellent progress on road construction. Quality is up to standards.' },
          { id: 2, author: 'Project Inspector', date: '2023-11-15', text: 'All safety protocols being followed. Team is dedicated.' },
          { id: 3, author: 'Supervisor', date: '2023-11-10', text: 'Expected completion by December as per schedule.' }
        ],
        project360Image: 'https://pchen66.github.io/Panolens/examples/asset/textures/equirectangular/tunnel.jpg' // Placeholder 360 image
      },
      {
        id: 2,
        name: 'School Building Project',
        startDate: '2022-06-01',
        endDate: '2023-05-31',
        budget: '₹1,00,00,000',
        progress: 100,
        priority: 'Medium',
        projectLevel: 'District',
        state: 'Uttar Pradesh',
        district: 'Aligarh',
        block: 'Block B',
        village: 'Village B1',
        scheme: 'District Scheme A',
        status: 'Completed',
        description: 'Construction of a new primary school building.',
        photos: ['school1.jpg', 'school2.jpg'],
        fundTimeline: [
          { date: '2022-06-01', amount: '₹25,00,000' },
          { date: '2022-09-01', amount: '₹25,00,000' },
          { date: '2022-12-01', amount: '₹25,00,000' },
          { date: '2023-03-01', amount: '₹25,00,000' }
        ],
        milestones: [
          { name: 'Planning', completed: true },
          { name: 'Construction', completed: true },
          { name: 'Furnishing', completed: true },
          { name: 'Handover', completed: true }
        ],
        contractor: { name: 'XYZ Builders', phone: '+91-9876543211', email: 'xyz@builders.com' },
        complaints: [],
        comments: [
          { id: 1, author: 'District Education Officer', date: '2023-05-31', text: 'Project completed successfully on time.' },
          { id: 2, author: 'Quality Auditor', date: '2023-05-25', text: 'All constructions meet quality standards.' },
          { id: 3, author: 'Principal', date: '2023-05-20', text: 'School is ready for inauguration.' }
        ]
      },
      {
        id: 3,
        name: 'Hospital Upgrade',
        startDate: '2023-03-01',
        endDate: '2024-02-28',
        budget: '₹75,00,000',
        progress: 30,
        priority: 'High',
        projectLevel: 'Block',
        state: 'Uttar Pradesh',
        district: 'Agra',
        block: 'Block C',
        scheme: 'Block Scheme A',
        status: 'Pending',
        description: 'Upgrading facilities in district hospital.',
        photos: ['hospital1.jpg'],
        fundTimeline: [
          { date: '2023-03-01', amount: '₹20,00,000' },
          { date: '2023-06-01', amount: '₹25,00,000' },
          { date: '2023-09-01', amount: '₹20,00,000' },
          { date: '2023-12-01', amount: '₹10,00,000' }
        ],
        milestones: [
          { name: 'Equipment Procurement', completed: false },
          { name: 'Renovation', completed: false },
          { name: 'Staff Training', completed: false },
          { name: 'Commissioning', completed: false }
        ],
        contractor: { name: 'HealthCare Solutions', phone: '+91-9876543212', email: 'healthcare@solutions.com' },
        complaints: [
          { id: 3, description: 'Delay in equipment delivery', status: 'Open' }
        ],
        comments: [
          { id: 1, author: 'Officer Name', date: '2023-11-15', text: 'Project on track, good progress so far.' },
          { id: 2, author: 'Supervisor', date: '2023-11-10', text: 'Minor delays due to equipment shortage.' }
        ]
      }
    ]
    setProjects(mockProjects)
    setFilteredProjects(mockProjects)
    setLoading(false)
    fetchProjects()
  }, [])

  useEffect(() => {
    let filtered = projects
    if (filters.projectLevel) {
      filtered = filtered.filter(p => p.projectLevel === filters.projectLevel)
    }
    if (filters.state) {
      filtered = filtered.filter(p => p.state === filters.state)
    }
    if (filters.district) {
      filtered = filtered.filter(p => p.district === filters.district)
    }
    if (filters.block) {
      filtered = filtered.filter(p => p.block === filters.block)
    }
    if (filters.village) {
      filtered = filtered.filter(p => p.village === filters.village)
    }
    if (filters.scheme) {
      filtered = filtered.filter(p => p.scheme === filters.scheme)
    }
    if (filters.status) {
      filtered = filtered.filter(p => p.status === filters.status)
    }
    setFilteredProjects(filtered)
  }, [filters, projects])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const viewDetails = (project) => {
    setSelectedProject(project)
  }

  const closeDetails = () => {
    setSelectedProject(null)
    setActiveTab('Overview')
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200'
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200'
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Running': return 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-200'
      case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200'
      case 'Pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-100">Projects</h1>

      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-gray-600 dark:text-gray-300">Loading projects...</p>
        </div>
      )}

      {error && (
        <div className="mb-6 bg-red-100 dark:bg-red-800 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-200 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {!loading && filteredProjects.length === 0 && (
        <div className="text-center py-8 text-gray-600 dark:text-gray-300">
          No projects found matching the selected filters.
        </div>
      )}

      {!loading && (
        <div className="mb-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 dark:text-gray-100">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <select
              className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
              value={filters.projectLevel}
              onChange={(e) => {
                const value = e.target.value;
                setFilters(prev => ({
                  projectLevel: value,
                  state: '',
                  district: '',
                  block: '',
                  village: '',
                  scheme: '',
                  status: ''
                }));
              }}
            >
              <option value="">Select Project Level</option>
              <option value="State">State Level Project</option>
              <option value="District">District Level Project</option>
              <option value="Block">Block Level Project</option>
              <option value="Panchayat">Panchayat Level Project</option>
            </select>

            {filters.projectLevel === 'State' && (
              <>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.scheme}
                  onChange={(e) => handleFilterChange('scheme', e.target.value)}
                >
                  <option value="">All Schemes</option>
                  {stateLevelSchemes.map((scheme) => (
                    <option key={scheme} value={scheme}>{scheme}</option>
                  ))}
                </select>
              </>
            )}

            {filters.projectLevel === 'District' && (
              <>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.district}
                  onChange={(e) => handleFilterChange('district', e.target.value)}
                >
                  <option value="">Select District</option>
                  {biharDistricts.map((district) => (
                    <option key={district} value={district}>{district}</option>
                  ))}
                </select>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.scheme}
                  onChange={(e) => handleFilterChange('scheme', e.target.value)}
                >
                  <option value="">All Schemes</option>
                  {districtLevelSchemes.map((scheme) => (
                    <option key={scheme} value={scheme}>{scheme}</option>
                  ))}
                </select>
              </>
            )}

            {filters.projectLevel === 'Block' && (
              <>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.state}
                  onChange={(e) => {
                    handleFilterChange('state', e.target.value)
                    handleFilterChange('district', '')
                    handleFilterChange('block', '')
                    handleFilterChange('scheme', '')
                  }}
                >
                  <option value="">Select State</option>
                  {indiaStates.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.district}
                  onChange={(e) => {
                    handleFilterChange('district', e.target.value)
                    handleFilterChange('block', '')
                    handleFilterChange('scheme', '')
                  }}
                >
                  <option value="">Select District</option>
                  {biharDistricts.map((district) => (
                    <option key={district} value={district}>{district}</option>
                  ))}
                </select>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.block}
                  onChange={(e) => handleFilterChange('block', e.target.value)}
                >
                  <option value="">Select Block</option>
                  <option value="Block A">Block A</option>
                  <option value="Block B">Block B</option>
                  <option value="Block C">Block C</option>
                </select>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.scheme}
                  onChange={(e) => handleFilterChange('scheme', e.target.value)}
                >
                  <option value="">All Schemes</option>
                  {blockLevelSchemes.map((scheme) => (
                    <option key={scheme} value={scheme}>{scheme}</option>
                  ))}
                </select>
              </>
            )}

            {filters.projectLevel === 'Panchayat' && (
              <>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.state}
                  onChange={(e) => {
                    handleFilterChange('state', e.target.value)
                    handleFilterChange('district', '')
                    handleFilterChange('block', '')
                    handleFilterChange('village', '')
                    handleFilterChange('scheme', '')
                  }}
                >
                  <option value="">Select State</option>
                  {indiaStates.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.district}
                  onChange={(e) => {
                    handleFilterChange('district', e.target.value)
                    handleFilterChange('block', '')
                    handleFilterChange('village', '')
                    handleFilterChange('scheme', '')
                  }}
                >
                  <option value="">Select District</option>
                  {biharDistricts.map((district) => (
                    <option key={district} value={district}>{district}</option>
                  ))}
                </select>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.block}
                  onChange={(e) => {
                    handleFilterChange('block', e.target.value)
                    handleFilterChange('village', '')
                    handleFilterChange('scheme', '')
                  }}
                >
                  <option value="">Select Block</option>
                  <option value="Block A">Block A</option>
                  <option value="Block B">Block B</option>
                  <option value="Block C">Block C</option>
                </select>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.village}
                  onChange={(e) => handleFilterChange('village', e.target.value)}
                >
                  <option value="">Select Panchayat</option>
                  <option value="Village A1">Village A1</option>
                  <option value="Village B1">Village B1</option>
                  <option value="Village C1">Village C1</option>
                </select>
                <select
                  className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
                  value={filters.scheme}
                  onChange={(e) => handleFilterChange('scheme', e.target.value)}
                >
                  <option value="">All Schemes</option>
                  {panchayatLevelSchemes.map((scheme) => (
                    <option key={scheme} value={scheme}>{scheme}</option>
                  ))}
                </select>
              </>
            )}

            <select
              className="p-2 border rounded bg-white dark:bg-gray-700 dark:text-gray-100"
              value={filters.status}
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              <option value="">All Status</option>
              <option value="Running">Running</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
        </div>
      </div>
      )}

      {/* Project Cards */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredProjects.map(project => (
          <div key={project.id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">{project.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300"><strong>Start:</strong> {project.startDate}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300"><strong>End:</strong> {project.endDate}</p>
            <p className="text-sm text-gray-600 dark:text-gray-300"><strong>Budget:</strong> {project.budget}</p>
            <div className="mt-2">
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>{project.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
            <div className="mt-2 flex justify-between items-center">
              <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(project.priority)}`}>
                {project.priority}
              </span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(project.status)}`}>
                {project.status}
              </span>
            </div>
            <button
              onClick={() => viewDetails(project)}
              className="mt-4 bg-blue-500 dark:bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors w-full"
            >
              View Details
            </button>
          </div>
        ))}
        </div>
      )}

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-4xl w-full max-h-screen overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 dark:text-gray-100">{selectedProject.name} Details</h2>

            {/* Tabs */}
            <div className="flex space-x-4 mb-6 border-b">
              {['Overview', 'Fund Info', 'Milestones', 'Gallery', 'Comments', '360° View'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 px-4 ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-500 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="space-y-6 dark:text-gray-300">
              {activeTab === 'Overview' && (
                <>
                  <p><strong>Description:</strong> {selectedProject.description}</p>
                  {/* Contractor Details */}
                  <div>
                    <strong>Contractor Details:</strong>
                    <p className="mt-2">Name: {selectedProject.contractor.name}</p>
                    <p>Phone: {selectedProject.contractor.phone}</p>
                    <p>Email: {selectedProject.contractor.email}</p>
                  </div>
                  {/* Complaint Section */}
                  <div>
                    <strong>Complaints (Project Specific):</strong>
                    {selectedProject.complaints.length > 0 ? (
                      <ul className="mt-2 space-y-2">
                        {selectedProject.complaints.map(complaint => (
                          <li key={complaint.id} className="border p-2 rounded bg-gray-100 dark:bg-gray-700">
                            <p>{complaint.description}</p>
                            <span className={`px-2 py-1 rounded text-xs ${
                              complaint.status === 'Resolved' ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200' :
                              complaint.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-200' :
                              'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200'
                            }`}>
                              {complaint.status}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-gray-500 dark:text-gray-400">No complaints for this project.</p>
                    )}
                  </div>
                </>
              )}

              {activeTab === 'Fund Info' && (
                <div>
                  <strong>Fund Release Timeline:</strong>
                  <ul className="list-disc list-inside mt-2">
                    {selectedProject.fundTimeline.map((release, index) => (
                      <li key={index}>{release.date}: {release.amount}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'Milestones' && (
                <div>
                  <strong>Milestones:</strong>
                  <ul className="mt-2 space-y-2">
                    {selectedProject.milestones.map((milestone, index) => (
                      <li key={index} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={milestone.completed}
                          readOnly
                          className="mr-2"
                        />
                        {milestone.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'Gallery' && (
                <div>
                  <strong>Photos of Work:</strong>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    {selectedProject.photos.map((photo, index) => (
                      <div key={index} className="bg-gray-200 dark:bg-gray-700 h-32 flex items-center justify-center rounded">
                        <span className="text-gray-500 dark:text-gray-300">{photo}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Comments' && (
                <div>
                  <strong>Project Comments & Notes:</strong>
                  {selectedProject.comments && selectedProject.comments.length > 0 ? (
                    <div className="mt-4 space-y-4">
                      {selectedProject.comments.map(comment => (
                        <div key={comment.id} className="border border-gray-300 dark:border-gray-600 rounded-lg p-4 bg-gray-50 dark:bg-gray-700">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <p className="font-semibold text-gray-800 dark:text-gray-100">{comment.author}</p>
                              <p className="text-sm text-gray-500 dark:text-gray-400">{comment.date}</p>
                            </div>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300">{comment.text}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-gray-500 dark:text-gray-400">No comments yet for this project.</p>
                  )}
                </div>
              )}

              {activeTab === '360° View' && (
                <Project360Viewer project={selectedProject} />
              )}
            </div>
            <button
              onClick={closeDetails}
              className="mt-6 bg-red-500 dark:bg-red-600 text-white px-4 py-2 rounded hover:bg-red-600 dark:hover:bg-red-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
