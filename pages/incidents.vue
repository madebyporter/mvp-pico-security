<template>
  <div>
    <!-- Page Header -->
    <div class="mb-8">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Incident Reports
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            Security incidents, alerts, and status updates
          </p>
        </div>
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2">
            <label for="filter" class="text-sm font-medium text-gray-700">Filter:</label>
            <select 
              id="filter" 
              v-model="selectedFilter" 
              class="block w-32 pl-3 pr-10 py-2 text-sm border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 rounded-md"
            >
              <option value="all">All</option>
              <option value="open">Open</option>
              <option value="investigating">Investigating</option>
              <option value="monitoring">Monitoring</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          <button class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-900 hover:bg-blue-800">
            New Report
          </button>
        </div>
      </div>
    </div>

    <!-- Incident Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="h-8 w-8 bg-red-500 rounded-full flex items-center justify-center">
                <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">
                  Open Incidents
                </dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ incidentsStats.open }}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="h-8 w-8 bg-yellow-500 rounded-full flex items-center justify-center">
                <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">
                  Under Investigation
                </dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ incidentsStats.investigating }}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">
                  Resolved Today
                </dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ incidentsStats.resolvedToday }}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">
                  Avg Response Time
                </dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ incidentsStats.avgResponseTime }}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Incidents List -->
    <div class="bg-white shadow rounded-lg">
      <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 class="text-lg leading-6 font-medium text-gray-900">
          All Incidents
        </h3>
        <p class="mt-1 text-sm text-gray-500">
          {{ filteredIncidents.length }} incidents found
        </p>
      </div>
      <div class="flow-root">
        <ul class="divide-y divide-gray-200">
          <li v-for="incident in filteredIncidents" :key="incident.id" class="px-6 py-4 hover:bg-gray-50">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <!-- Severity Indicator -->
                <div :class="getSeverityColor(incident.severity)" class="h-12 w-12 rounded-full flex items-center justify-center">
                  <svg class="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                  </svg>
                </div>

                <!-- Incident Details -->
                <div class="flex-1">
                  <div class="flex items-center space-x-2">
                    <h4 class="text-sm font-medium text-gray-900">{{ incident.type }}</h4>
                    <span :class="getSeverityBadgeColor(incident.severity)" class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium">
                      {{ incident.severity }}
                    </span>
                  </div>
                  <div class="mt-1">
                    <p class="text-sm text-gray-600">{{ incident.description }}</p>
                  </div>
                  <div class="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                    <div class="flex items-center">
                      <svg class="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      {{ incident.location }}
                    </div>
                    <div class="flex items-center">
                      <svg class="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {{ incident.reportedAt }}
                    </div>
                    <div class="flex items-center">
                      <svg class="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                      </svg>
                      {{ incident.reportedBy }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- Status and Actions -->
              <div class="flex items-center space-x-4">
                <span :class="getStatusColor(incident.status)" class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium">
                  {{ incident.status }}
                </span>
                <button 
                  @click="selectedIncident = incident"
                  class="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  View Details
                </button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>

    <!-- Incident Detail Modal -->
    <div v-if="selectedIncident" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="selectedIncident = null">
      <div class="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white" @click.stop>
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-medium text-gray-900">Incident Details</h3>
          <button @click="selectedIncident = null" class="text-gray-400 hover:text-gray-600">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700">Incident Type</label>
              <p class="mt-1 text-sm text-gray-900">{{ selectedIncident.type }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Severity</label>
              <span :class="getSeverityBadgeColor(selectedIncident.severity)" class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1">
                {{ selectedIncident.severity }}
              </span>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Status</label>
              <span :class="getStatusColor(selectedIncident.status)" class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1">
                {{ selectedIncident.status }}
              </span>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Reported By</label>
              <p class="mt-1 text-sm text-gray-900">{{ selectedIncident.reportedBy }}</p>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700">Location</label>
            <p class="mt-1 text-sm text-gray-900">{{ selectedIncident.location }}</p>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700">Description</label>
            <p class="mt-1 text-sm text-gray-900">{{ selectedIncident.description }}</p>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700">Actions Taken</label>
            <p class="mt-1 text-sm text-gray-900">{{ selectedIncident.actionsTaken }}</p>
          </div>
          
          <div class="flex items-center justify-between pt-4 border-t border-gray-200">
            <div class="text-sm text-gray-500">
              Reported: {{ selectedIncident.reportedAt }}
            </div>
            <div class="flex space-x-2">
              <button class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                Update Status
              </button>
              <button class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-900 hover:bg-blue-800">
                Add Note
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Reactive data
const selectedFilter = ref('all')
const selectedIncident = ref(null)

// Sample incidents data
const incidents = [
  {
    id: 1,
    type: 'Unauthorized Access',
    severity: 'High',
    status: 'Investigating',
    location: 'Downtown Plaza - Parking Garage Level 2',
    description: 'Individual attempted to access restricted area without proper credentials. Security cameras captured footage.',
    reportedBy: 'Maria Rodriguez',
    reportedAt: 'Today at 2:30 PM',
    actionsTaken: 'Subject was approached and escorted out. Incident reported to management. Reviewing camera footage for identification.'
  },
  {
    id: 2,
    type: 'Vandalism',
    severity: 'Medium',
    status: 'Resolved',
    location: 'Riverside Mall - Food Court Restrooms',
    description: 'Graffiti found on restroom walls. Maintenance team notified for cleanup.',
    reportedBy: 'James Thompson',
    reportedAt: 'Today at 1:15 PM',
    actionsTaken: 'Area cordoned off, maintenance completed cleanup, additional patrols scheduled for the area.'
  },
  {
    id: 3,
    type: 'Suspicious Activity',
    severity: 'Low',
    status: 'Monitoring',
    location: 'Office Complex A - Main Lobby',
    description: 'Individual observed loitering in lobby area for extended period without apparent business purpose.',
    reportedBy: 'Lisa Chen',
    reportedAt: 'Today at 11:45 AM',
    actionsTaken: 'Subject questioned and asked to leave. Continuing to monitor through security cameras.'
  },
  {
    id: 4,
    type: 'Equipment Malfunction',
    severity: 'High',
    status: 'Open',
    location: 'Medical Center - Camera System Zone 3',
    description: 'Three security cameras in the east wing have lost connection. Maintenance team contacted.',
    reportedBy: 'Sarah Wilson',
    reportedAt: 'Today at 10:20 AM',
    actionsTaken: 'IT support contacted, additional physical patrols deployed to affected area.'
  },
  {
    id: 5,
    type: 'Theft',
    severity: 'High',
    status: 'Investigating',
    location: 'Warehouse District - Loading Dock',
    description: 'Package reported missing from secure delivery area. Client contacted regarding missing shipment.',
    reportedBy: 'David Martinez',
    reportedAt: 'Yesterday at 11:30 PM',
    actionsTaken: 'Police report filed, reviewing security footage, interviewing staff members present during delivery window.'
  },
  {
    id: 6,
    type: 'Fire Alarm',
    severity: 'Medium',
    status: 'Resolved',
    location: 'Office Complex A - Floor 3',
    description: 'Fire alarm activated in third floor conference room. Turned out to be cooking smoke from adjacent break room.',
    reportedBy: 'Robert Garcia',
    reportedAt: 'Yesterday at 4:15 PM',
    actionsTaken: 'Floor evacuated per protocol, fire department contacted, all-clear given after investigation.'
  },
  {
    id: 7,
    type: 'Medical Emergency',
    severity: 'High',
    status: 'Resolved',
    location: 'Downtown Plaza - Main Entrance',
    description: 'Visitor suffered apparent heart attack. Emergency services called immediately.',
    reportedBy: 'Maria Rodriguez',
    reportedAt: 'Yesterday at 2:00 PM',
    actionsTaken: 'First aid administered, EMS arrived within 6 minutes, patient transported to hospital. Family notified.'
  },
  {
    id: 8,
    type: 'Noise Complaint',
    severity: 'Low',
    status: 'Resolved',
    location: 'Riverside Mall - Parking Lot',
    description: 'Loud music from vehicle in parking lot disturbing nearby businesses.',
    reportedBy: 'James Thompson',
    reportedAt: 'Yesterday at 6:30 PM',
    actionsTaken: 'Vehicle owner contacted and asked to reduce volume. Compliance achieved without further issues.'
  }
]

// Computed properties
const filteredIncidents = computed(() => {
  if (selectedFilter.value === 'all') {
    return incidents
  }
  return incidents.filter(incident => incident.status.toLowerCase() === selectedFilter.value)
})

const incidentsStats = computed(() => {
  const open = incidents.filter(i => i.status === 'Open').length
  const investigating = incidents.filter(i => i.status === 'Investigating').length
  const resolvedToday = incidents.filter(i => i.status === 'Resolved' && i.reportedAt.includes('Today')).length
  
  return {
    open,
    investigating,
    resolvedToday,
    avgResponseTime: '12 min'
  }
})

// Helper functions
function getSeverityColor(severity) {
  switch (severity) {
    case 'High':
      return 'bg-red-500'
    case 'Medium':
      return 'bg-yellow-500'
    case 'Low':
      return 'bg-blue-500'
    default:
      return 'bg-gray-500'
  }
}

function getSeverityBadgeColor(severity) {
  switch (severity) {
    case 'High':
      return 'bg-red-100 text-red-800'
    case 'Medium':
      return 'bg-yellow-100 text-yellow-800'
    case 'Low':
      return 'bg-blue-100 text-blue-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getStatusColor(status) {
  switch (status) {
    case 'Open':
      return 'bg-red-100 text-red-800'
    case 'Investigating':
      return 'bg-yellow-100 text-yellow-800'
    case 'Monitoring':
      return 'bg-blue-100 text-blue-800'
    case 'Resolved':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}
</script>