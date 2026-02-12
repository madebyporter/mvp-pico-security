<template>
  <div>
    <!-- Page Header -->
    <div class="mb-8">
      <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
        Dashboard Overview
      </h2>
      <p class="mt-1 text-sm text-gray-500">
        Real-time overview of security operations for {{ new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) }}
      </p>
    </div>

    <!-- Key Metrics -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white overflow-hidden shadow rounded-lg">
        <div class="p-5">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <div class="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">
                  Active Guards
                </dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ activeGuards.length }}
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
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">
                  Sites Covered
                </dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ todayShifts.length }}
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
                  {{ openIncidents.length }}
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
              <div class="h-8 w-8 bg-red-500 rounded-full flex items-center justify-center">
                <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
            </div>
            <div class="ml-5 w-0 flex-1">
              <dl>
                <dt class="text-sm font-medium text-gray-500 truncate">
                  Hours Today
                </dt>
                <dd class="text-lg font-medium text-gray-900">
                  {{ totalHoursToday }}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Today's Shifts and Recent Incidents -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Today's Shifts -->
      <div class="bg-white shadow rounded-lg">
        <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 class="text-lg leading-6 font-medium text-gray-900">
            Today's Shifts
          </h3>
          <p class="mt-1 text-sm text-gray-500">
            Current and upcoming shifts for today
          </p>
        </div>
        <div class="flow-root">
          <ul class="divide-y divide-gray-200">
            <li v-for="shift in todayShifts" :key="shift.id" class="px-4 py-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <div class="flex-shrink-0">
                    <div class="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                      <span class="text-sm font-medium text-gray-700">{{ shift.guard.split(' ').map(n => n[0]).join('') }}</span>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ shift.guard }}</div>
                    <div class="text-sm text-gray-500">{{ shift.site }}</div>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <span :class="getShiftStatusColor(shift.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ shift.status }}
                  </span>
                  <div class="text-sm text-gray-500">{{ shift.time }}</div>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <div class="px-4 py-3 border-t border-gray-200">
          <NuxtLink to="/scheduling" class="text-sm font-medium text-blue-600 hover:text-blue-500">
            View all shifts →
          </NuxtLink>
        </div>
      </div>

      <!-- Recent Incidents -->
      <div class="bg-white shadow rounded-lg">
        <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 class="text-lg leading-6 font-medium text-gray-900">
            Recent Incidents
          </h3>
          <p class="mt-1 text-sm text-gray-500">
            Latest security incidents and alerts
          </p>
        </div>
        <div class="flow-root">
          <ul class="divide-y divide-gray-200">
            <li v-for="incident in recentIncidents" :key="incident.id" class="px-4 py-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <div class="flex-shrink-0">
                    <div :class="getIncidentIconColor(incident.severity)" class="h-8 w-8 rounded-full flex items-center justify-center">
                      <svg class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                      </svg>
                    </div>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">{{ incident.type }}</div>
                    <div class="text-sm text-gray-500">{{ incident.location }} - {{ incident.time }}</div>
                  </div>
                </div>
                <div class="flex items-center">
                  <span :class="getIncidentStatusColor(incident.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                    {{ incident.status }}
                  </span>
                </div>
              </div>
            </li>
          </ul>
        </div>
        <div class="px-4 py-3 border-t border-gray-200">
          <NuxtLink to="/incidents" class="text-sm font-medium text-blue-600 hover:text-blue-500">
            View all incidents →
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Sample data for today's operations
const todayShifts = [
  { 
    id: 1, 
    guard: 'Maria Rodriguez', 
    site: 'Downtown Plaza', 
    time: '6:00 AM - 2:00 PM', 
    status: 'Active'
  },
  { 
    id: 2, 
    guard: 'James Thompson', 
    site: 'Riverside Mall', 
    time: '8:00 AM - 4:00 PM', 
    status: 'Active'
  },
  { 
    id: 3, 
    guard: 'Lisa Chen', 
    site: 'Office Complex A', 
    time: '2:00 PM - 10:00 PM', 
    status: 'Upcoming'
  },
  { 
    id: 4, 
    guard: 'David Martinez', 
    site: 'Warehouse District', 
    time: '10:00 PM - 6:00 AM', 
    status: 'Upcoming'
  },
  { 
    id: 5, 
    guard: 'Sarah Wilson', 
    site: 'Medical Center', 
    time: '7:00 AM - 3:00 PM', 
    status: 'Active'
  }
]

const recentIncidents = [
  {
    id: 1,
    type: 'Unauthorized Access',
    location: 'Downtown Plaza - Parking Garage',
    time: '2:30 PM',
    status: 'Investigating',
    severity: 'Medium'
  },
  {
    id: 2,
    type: 'Vandalism',
    location: 'Riverside Mall - Food Court',
    time: '1:15 PM',
    status: 'Resolved',
    severity: 'Low'
  },
  {
    id: 3,
    type: 'Suspicious Activity',
    location: 'Office Complex A - Lobby',
    time: '11:45 AM',
    status: 'Monitoring',
    severity: 'Low'
  },
  {
    id: 4,
    type: 'Equipment Malfunction',
    location: 'Medical Center - Camera System',
    time: '10:20 AM',
    status: 'Open',
    severity: 'High'
  }
]

const activeGuards = todayShifts.filter(shift => shift.status === 'Active')
const openIncidents = recentIncidents.filter(incident => incident.status !== 'Resolved')
const totalHoursToday = 64 // Sample calculation

// Helper functions for styling
function getShiftStatusColor(status) {
  switch (status) {
    case 'Active':
      return 'bg-green-100 text-green-800'
    case 'Upcoming':
      return 'bg-blue-100 text-blue-800'
    case 'Completed':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

function getIncidentIconColor(severity) {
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

function getIncidentStatusColor(status) {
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