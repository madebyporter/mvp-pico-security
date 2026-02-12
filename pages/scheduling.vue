<template>
  <div>
    <!-- Page Header -->
    <div class="mb-8">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold leading-7 text-gray-900 sm:text-3xl sm:truncate">
            Shift Scheduling
          </h2>
          <p class="mt-1 text-sm text-gray-500">
            Weekly calendar view of guard assignments across client sites
          </p>
        </div>
        <div class="flex items-center space-x-4">
          <button class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            Previous Week
          </button>
          <span class="text-lg font-medium text-gray-900">
            Week of {{ weekStart }}
          </span>
          <button class="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            Next Week
            <svg class="h-4 w-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>
          <button class="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-900 hover:bg-blue-800">
            Add Shift
          </button>
        </div>
      </div>
    </div>

    <!-- Weekly Calendar -->
    <div class="bg-white shadow rounded-lg overflow-hidden">
      <!-- Calendar Header -->
      <div class="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div class="grid grid-cols-8 gap-4">
          <div class="text-sm font-medium text-gray-500">Site / Time</div>
          <div v-for="day in weekDays" :key="day.date" class="text-center">
            <div class="text-sm font-medium text-gray-900">{{ day.name }}</div>
            <div class="text-xs text-gray-500">{{ day.date }}</div>
          </div>
        </div>
      </div>

      <!-- Calendar Body -->
      <div class="divide-y divide-gray-200">
        <div v-for="site in sites" :key="site.name" class="px-6 py-4">
          <div class="grid grid-cols-8 gap-4 items-center">
            <!-- Site Info -->
            <div class="space-y-1">
              <div class="text-sm font-medium text-gray-900">{{ site.name }}</div>
              <div class="text-xs text-gray-500">{{ site.address }}</div>
              <div class="text-xs text-blue-600">{{ site.hours }}</div>
            </div>

            <!-- Daily Assignments -->
            <div v-for="day in weekDays" :key="`${site.name}-${day.date}`" class="space-y-2">
              <div 
                v-for="shift in getShiftsForSiteAndDay(site.name, day.date)" 
                :key="`${site.name}-${day.date}-${shift.id}`"
                :class="getShiftColorClass(shift.guard)"
                class="px-2 py-1 rounded text-xs font-medium text-center cursor-pointer hover:opacity-80"
              >
                <div>{{ shift.guard }}</div>
                <div class="text-xs opacity-75">{{ shift.time }}</div>
              </div>
              <button 
                v-if="!getShiftsForSiteAndDay(site.name, day.date).length"
                class="w-full py-2 border-2 border-dashed border-gray-200 rounded text-xs text-gray-400 hover:border-gray-300 hover:text-gray-500"
              >
                + Add shift
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Guard Availability -->
    <div class="mt-8 bg-white shadow rounded-lg">
      <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
        <h3 class="text-lg leading-6 font-medium text-gray-900">
          Guard Availability
        </h3>
        <p class="mt-1 text-sm text-gray-500">
          Current status and availability of security personnel
        </p>
      </div>
      <div class="px-6 py-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="guard in guards" :key="guard.id" class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <div class="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                  <span class="text-sm font-medium text-gray-700">{{ guard.name.split(' ').map(n => n[0]).join('') }}</span>
                </div>
              </div>
              <div class="ml-3">
                <div class="text-sm font-medium text-gray-900">{{ guard.name }}</div>
                <div class="text-xs text-gray-500">{{ guard.certifications.join(', ') }}</div>
              </div>
            </div>
            <div class="flex items-center space-x-2">
              <span :class="getAvailabilityColor(guard.status)" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium">
                {{ guard.status }}
              </span>
              <div class="text-xs text-gray-500">{{ guard.hoursThisWeek }}h</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// Get current date and week
const today = new Date()
const currentWeekStart = new Date(today.setDate(today.getDate() - today.getDay()))
const weekStart = currentWeekStart.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })

// Generate week days
const weekDays = Array.from({ length: 7 }, (_, i) => {
  const date = new Date(currentWeekStart)
  date.setDate(currentWeekStart.getDate() + i)
  return {
    name: date.toLocaleDateString('en-US', { weekday: 'short' }),
    date: date.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })
  }
})

// Sample sites data
const sites = [
  {
    name: 'Downtown Plaza',
    address: '123 Main St, Pico Rivera',
    hours: '24/7 Coverage'
  },
  {
    name: 'Riverside Mall',
    address: '456 River Ave, Pico Rivera',
    hours: '8AM - 10PM'
  },
  {
    name: 'Office Complex A',
    address: '789 Business Blvd, Pico Rivera',
    hours: '6AM - 11PM'
  },
  {
    name: 'Medical Center',
    address: '321 Health Way, Pico Rivera',
    hours: '24/7 Coverage'
  },
  {
    name: 'Warehouse District',
    address: '654 Industrial Dr, Pico Rivera',
    hours: '10PM - 6AM'
  }
]

// Sample guard data
const guards = [
  {
    id: 1,
    name: 'Maria Rodriguez',
    certifications: ['CPR', 'First Aid'],
    status: 'Available',
    hoursThisWeek: 32,
    color: 'blue'
  },
  {
    id: 2,
    name: 'James Thompson',
    certifications: ['Armed Security', 'CPR'],
    status: 'On Duty',
    hoursThisWeek: 40,
    color: 'green'
  },
  {
    id: 3,
    name: 'Lisa Chen',
    certifications: ['First Aid', 'Surveillance'],
    status: 'Available',
    hoursThisWeek: 28,
    color: 'purple'
  },
  {
    id: 4,
    name: 'David Martinez',
    certifications: ['Armed Security', 'K9 Handler'],
    status: 'Off Duty',
    hoursThisWeek: 36,
    color: 'orange'
  },
  {
    id: 5,
    name: 'Sarah Wilson',
    certifications: ['CPR', 'First Aid'],
    status: 'On Duty',
    hoursThisWeek: 35,
    color: 'pink'
  },
  {
    id: 6,
    name: 'Robert Garcia',
    certifications: ['Armed Security', 'Patrol'],
    status: 'Available',
    hoursThisWeek: 30,
    color: 'indigo'
  }
]

// Sample shifts data
const shifts = [
  // Monday shifts
  { id: 1, site: 'Downtown Plaza', guard: 'Maria Rodriguez', guardColor: 'blue', day: weekDays[1].date, time: '6AM-2PM' },
  { id: 2, site: 'Riverside Mall', guard: 'James Thompson', guardColor: 'green', day: weekDays[1].date, time: '8AM-4PM' },
  { id: 3, site: 'Medical Center', guard: 'Sarah Wilson', guardColor: 'pink', day: weekDays[1].date, time: '7AM-3PM' },
  
  // Tuesday shifts
  { id: 4, site: 'Downtown Plaza', guard: 'Lisa Chen', guardColor: 'purple', day: weekDays[2].date, time: '2PM-10PM' },
  { id: 5, site: 'Office Complex A', guard: 'David Martinez', guardColor: 'orange', day: weekDays[2].date, time: '6AM-2PM' },
  { id: 6, site: 'Warehouse District', guard: 'Robert Garcia', guardColor: 'indigo', day: weekDays[2].date, time: '10PM-6AM' },
  
  // Wednesday shifts
  { id: 7, site: 'Downtown Plaza', guard: 'Maria Rodriguez', guardColor: 'blue', day: weekDays[3].date, time: '6AM-2PM' },
  { id: 8, site: 'Riverside Mall', guard: 'James Thompson', guardColor: 'green', day: weekDays[3].date, time: '8AM-4PM' },
  { id: 9, site: 'Medical Center', guard: 'Sarah Wilson', guardColor: 'pink', day: weekDays[3].date, time: '3PM-11PM' },
  
  // Thursday shifts
  { id: 10, site: 'Office Complex A', guard: 'Lisa Chen', guardColor: 'purple', day: weekDays[4].date, time: '2PM-10PM' },
  { id: 11, site: 'Warehouse District', guard: 'David Martinez', guardColor: 'orange', day: weekDays[4].date, time: '10PM-6AM' },
  
  // Friday shifts
  { id: 12, site: 'Downtown Plaza', guard: 'Robert Garcia', guardColor: 'indigo', day: weekDays[5].date, time: '6AM-2PM' },
  { id: 13, site: 'Riverside Mall', guard: 'Maria Rodriguez', guardColor: 'blue', day: weekDays[5].date, time: '8AM-4PM' },
  { id: 14, site: 'Medical Center', guard: 'James Thompson', guardColor: 'green', day: weekDays[5].date, time: '7AM-3PM' },
  
  // Saturday shifts
  { id: 15, site: 'Warehouse District', guard: 'Lisa Chen', guardColor: 'purple', day: weekDays[6].date, time: '10PM-6AM' },
  { id: 16, site: 'Office Complex A', guard: 'Sarah Wilson', guardColor: 'pink', day: weekDays[6].date, time: '8AM-4PM' },
]

// Helper functions
function getShiftsForSiteAndDay(siteName, day) {
  return shifts.filter(shift => shift.site === siteName && shift.day === day)
}

function getShiftColorClass(guardName) {
  const guard = guards.find(g => g.name === guardName)
  const color = guard ? guard.color : 'gray'
  
  const colorMap = {
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-green-100 text-green-800',
    purple: 'bg-purple-100 text-purple-800',
    orange: 'bg-orange-100 text-orange-800',
    pink: 'bg-pink-100 text-pink-800',
    indigo: 'bg-indigo-100 text-indigo-800',
    gray: 'bg-gray-100 text-gray-800'
  }
  
  return colorMap[color] || colorMap.gray
}

function getAvailabilityColor(status) {
  switch (status) {
    case 'Available':
      return 'bg-green-100 text-green-800'
    case 'On Duty':
      return 'bg-blue-100 text-blue-800'
    case 'Off Duty':
      return 'bg-gray-100 text-gray-800'
    case 'Unavailable':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}
</script>