<template>
  <div id="app-wrapper" class="flex flex-col min-h-screen font-inter">

    <!-- Header -->
    <header class="bg-white shadow-md sticky top-0 z-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <h1 class="text-2xl font-bold text-indigo-600">My Job Tracker</h1>
          <button @click="toggleForm"
            :class="showForm ? 'bg-red-500 hover:bg-red-600' : 'bg-indigo-600 hover:bg-indigo-700'"
            class="text-white font-medium py-2 px-4 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:-translate-y-0.5">
            <span v-if="!showForm">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 inline-block -mt-0.5" viewBox="0 0 20 20"
                fill="currentColor">
                <path fill-rule="evenodd"
                  d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                  clip-rule="evenodd" />
              </svg>
              Add Job
            </span>
            <span v-else>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 inline-block -mt-0.5" viewBox="0 0 20 20"
                fill="currentColor">
                <path fill-rule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clip-rule="evenodd" />
              </svg>
              Cancel
            </span>
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-grow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <!-- Add/Edit Job Form -->
        <transition name="fade">
          <div v-if="showForm" class="mb-8">
            <form @submit.prevent="handleSubmit"
              class="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-200">
              <h2 class="text-2xl font-semibold text-gray-800 mb-6">{{ isEditing ? 'Edit Job Application' : 'Add New Job Application' }}</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- Company -->
                <div>
                  <label for="company" class="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <input type="text" id="company" v-model="newJob.company" placeholder="e.g. Google"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required>
                </div>
                <!-- Job Title -->
                <div>
                  <label for="title" class="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                  <input type="text" id="title" v-model="newJob.title" placeholder="e.g. Software Engineer"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required>
                </div>
                <!-- Status -->
                <div>
                  <label for="status" class="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select id="status" v-model="newJob.status"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white">
                    <option v-for="status in statusOptions" :key="status">{{ status }}</option>
                  </select>
                </div>
                <!-- Date Applied -->
                <div>
                  <label for="date" class="block text-sm font-medium text-gray-700 mb-1">Date Applied</label>
                  <input type="date" id="date" v-model="newJob.date"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required>
                </div>
              </div>
              <!-- Form Buttons -->
              <div class="flex justify-end mt-8">
                <button type="button" @click="toggleForm"
                  class="text-gray-700 font-medium py-2 px-5 mr-4 rounded-lg border border-gray-300 hover:bg-gray-50 transition duration-300">
                  Cancel
                </button>
                <button type="submit"
                  class="text-white font-medium py-2 px-5 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:-translate-y-0.5"
                  :class="isEditing ? 'bg-green-500 hover:bg-green-600' : 'bg-indigo-600 hover:bg-indigo-700'">
                  {{ isEditing ? 'Save Changes' : 'Add Job' }}
                </button>
              </div>
            </form>
          </div>
        </transition>

        <!-- Job List Area -->
        <div v-if="!showForm">
        
          <!-- *** FILTER BUTTONS BAR (BARU) *** -->
          <div class="flex space-x-2 mb-6 pb-4 border-b border-gray-200">
            <button @click="setFilter('All')" 
              :class="selectedStatusFilter === 'All' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'"
              class="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm border border-gray-300">
              All ({{ jobs.length }})
            </button>
            <button v-for="status in statusOptions" :key="status" @click="setFilter(status)"
              :class="selectedStatusFilter === status ? 'bg-indigo-100 text-indigo-700' : 'bg-white text-gray-700 hover:bg-gray-50'"
              class="px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm border border-gray-300">
              {{ status }} ({{ getCountForStatus(status) }})
            </button>
          </div>
          <!-- *** AKHIR FILTER BUTTONS *** -->

          <!-- Empty State (DIPERBARUI) -->
          <div v-if="filteredJobs.length === 0" class="text-center bg-white p-12 rounded-2xl shadow-lg border border-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="mx-auto h-16 w-16 text-gray-400" fill="none"
              viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 class="mt-4 text-xl font-semibold text-gray-800">
              {{ selectedStatusFilter === 'All' ? 'No jobs tracked yet' : 'No jobs match this filter' }}
            </h3>
            <p class="mt-2 text-gray-500">
              {{ selectedStatusFilter === 'All' ? 'Click "Add Job" to get started!' : 'Try selecting another status.' }}
            </p>
          </div>

          <!-- Job Cards Grid (DIPERBARUI: v-for="job in filteredJobs") -->
          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="job in filteredJobs" :key="job.id"
              class="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">

              <!-- Card Header -->
              <div>
                <div class="flex justify-between items-start">
                  <h3 class="text-xl font-bold text-gray-900">{{ job.company }}</h3>

                  <!-- Kustom Dropdown Wrapper -->
                  <div class="relative dropdown-wrapper">
                    <!-- Tombol Badge Kustom -->
                    <button @click.stop="toggleDropdown(job.id)" :class="getStatusColor(job.status, false)"
                      class="text-sm font-medium px-2.5 py-0.5 rounded-md appearance-none focus:outline-none focus:ring-0 border-0 cursor-pointer transition-all duration-200 hover:opacity-80 flex items-center">
                      {{ job.status }}
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 ml-1" viewBox="0 0 20 20"
                        fill="currentColor">
                        <path fill-rule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clip-rule="evenodd" />
                      </svg>
                    </button>

                    <!-- Menu Dropdown Kustom -->
                    <transition name="fade-fast">
                      <div v-if="openDropdownId === job.id" @click.stop
                        class="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl z-10 border border-gray-100 overflow-hidden">
                        
                        <!-- Opsi Dropdown Kustom dengan Warna -->
                        <button v-for="status in statusOptions" :key="status" @click="selectStatus(job, status)"
                          :class="[getStatusColor(status, true), 'block w-full text-left px-4 py-2 text-sm font-medium transition-colors duration-150 ease-in-out']">
                          {{ status }}
                        </button>

                      </div>
                    </transition>
                  </div>
                </div>
                <p class="text-gray-700 font-medium mt-1">{{ job.title }}</p>
                <p class="text-gray-500 text-sm mt-2">Applied on: {{ formatDate(job.date) }}</p>
              </div>

              <!-- Card Footer (Buttons) -->
              <div class="flex justify-end space-x-3 mt-6">
                <button @click="startEdit(job)"
                  class="text-indigo-600 hover:text-indigo-800 transition duration-300 p-1.5 rounded-full hover:bg-indigo-100">
                  <span class="sr-only">Edit</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                    <path fill-rule="evenodd"
                      d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
                      clip-rule="evenodd" />
                  </svg>
                </button>
                <button @click="deleteJob(job.id)"
                  class="text-red-500 hover:text-red-700 transition duration-300 p-1.5 rounded-full hover:bg-red-100">
                  <span class="sr-only">Delete</span>
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd"
                      d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                      clip-rule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-white mt-12 border-t border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
        <p class="text-gray-500 text-sm">&copy; {{ new Date().getFullYear() }} Dmun's Job Tracker. All rights reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue' // Tambahkan 'computed'

// === TIPE & INTERFACE ===
type Status = 'Applied' | 'Interview' | 'Offer' | 'Rejected';
// 'All' adalah untuk filter, bukan bagian dari Status job
type FilterStatus = Status | 'All'; 

interface Job {
  id: number;
  company: string;
  title: string;
  status: Status;
  date: string;
}

interface NewJob {
  company: string;
  title: string;
  status: Status;
  date: string;
}

// === STATE ===
const jobs = ref<Job[]>([]);
const showForm = ref<boolean>(false);
const isEditing = ref<boolean>(false);
const editingJobId = ref<number | null>(null);
const openDropdownId = ref<number | null>(null);
const statusOptions: Status[] = ['Applied', 'Interview', 'Offer', 'Rejected'];

// --- STATE BARU UNTUK FILTER ---
const selectedStatusFilter = ref<FilterStatus>('All');

const newJob = ref<NewJob>({
  company: '',
  title: '',
  status: 'Applied',
  date: getTodayDate(),
});

// === MOCK DATA ===
const mockData: Job[] = [
  { id: 1, company: 'Google', title: 'Frontend Engineer', status: 'Interview', date: '2025-11-01' },
  { id: 2, company: 'Facebook', title: 'Fullstack Developer', status: 'Applied', date: '2025-11-03' },
  { id: 3, company: 'Netflix', title: 'Product Manager', status: 'Rejected', date: '2025-10-28' },
];

// === LIFECYCLE & EVENT LISTENERS ===
const closeDropdowns = () => {
  openDropdownId.value = null;
};

onMounted(() => {
  jobs.value = mockData;
  document.addEventListener('click', closeDropdowns);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', closeDropdowns);
});

// === COMPUTED PROPERTIES (BARU) ===

/**
 * Daftar job yang sudah difilter secara reaktif.
 * Inilah yang akan ditampilkan di grid.
 */
const filteredJobs = computed(() => {
  if (selectedStatusFilter.value === 'All') {
    return jobs.value; // Tampilkan semua jika filter 'All'
  }
  return jobs.value.filter(job => job.status === selectedStatusFilter.value);
});

/**
 * Menghitung jumlah job untuk status tertentu (untuk badge filter).
 */
function getCountForStatus(status: Status): number {
  return jobs.value.filter(job => job.status === status).length;
}


// === METHODS ===

// --- Logika Filter (BARU) ---
/**
 * Mengatur filter yang sedang aktif.
 * @param status Status yang dipilih untuk filter
 */
function setFilter(status: FilterStatus): void {
  selectedStatusFilter.value = status;
}

// --- Logika Dropdown Kustom ---
function toggleDropdown(id: number): void {
  openDropdownId.value = (openDropdownId.value === id) ? null : id;
}

function selectStatus(job: Job, status: Status): void {
  job.status = status;
  openDropdownId.value = null; // Tutup dropdown setelah memilih
  // Nanti di sini kita panggil API
}

// --- Logika Form ---
function toggleForm(): void {
  showForm.value = !showForm.value;
  if (!showForm.value) {
    resetForm();
  }
}

function resetForm(): void {
  isEditing.value = false;
  editingJobId.value = null;
  newJob.value = {
    company: '',
    title: '',
    status: 'Applied',
    date: getTodayDate(),
  };
}

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0] || '';
}

function handleSubmit(): void {
  if (isEditing.value) {
    // Update job
    const index = jobs.value.findIndex(job => job.id === editingJobId.value);
    if (index !== -1) {
      jobs.value[index] = { ...newJob.value, id: editingJobId.value as number };
    }
  } else {
    // Tambah job baru
    const jobToAdd: Job = {
      ...newJob.value,
      id: Date.now(),
    };
    jobs.value.unshift(jobToAdd);
  }
  toggleForm();
}

function startEdit(job: Job): void {
  isEditing.value = true;
  editingJobId.value = job.id;
  newJob.value = { ...job };
  showForm.value = true;
}

function deleteJob(id: number): void {
  if (true) {
    jobs.value = jobs.value.filter(job => job.id !== id);
  }
}

// --- Helper Functions ---
function formatDate(dateString: string): string {
  if (!dateString) return 'N/A';
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
  const date = new Date(dateString);
  date.setDate(date.getDate() + 1); // Koreksi timezone
  return date.toLocaleDateString('en-US', options);
}

/**
 * Mendapatkan kelas Tailwind untuk status.
 * @param status Status job
 * @param isOption Apakah ini untuk menu dropdown (true) atau badge (false)
 */
function getStatusColor(status: Status, isOption: boolean): string {
  // Palet warna solid (Figma style)
  const colors = {
    Applied: 'bg-blue-200 text-blue-900',
    Interview: 'bg-green-300 text-green-900',
    Offer: 'bg-purple-300 text-purple-900',
    Rejected: 'bg-red-300 text-red-900',
    Default: 'bg-gray-200 text-gray-700'
  };

  const statusColor = colors[status] || colors.Default;

  if (isOption) {
    // Untuk Opsi Dropdown: tambahkan hover state
    switch (status) {
      case 'Applied': return 'text-blue-900 hover:bg-blue-100';
      case 'Interview': return 'text-green-900 hover:bg-green-100';
      case 'Offer': return 'text-purple-900 hover:bg-purple-100';
      case 'Rejected': return 'text-red-900 hover:bg-red-100';
      default: return 'text-gray-700 hover:bg-gray-100';
    }
  }
  
  // Untuk Badge: kembalikan warna solid
  return statusColor;
}
</script>

<style scoped>
/* Transisi Form */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Transisi Dropdown Kustom */
.fade-fast-enter-active,
.fade-fast-leave-active {
  transition: opacity 0.15s ease-in-out;
}
.fade-fast-enter-from,
.fade-fast-leave-to {
  opacity: 0;
}
</style>