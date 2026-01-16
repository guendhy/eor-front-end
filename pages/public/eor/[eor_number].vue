<template>
  <div
    class="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-purple-50 overflow-hidden flex items-center justify-center p-12"
  >
    <div
      class="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
    >
      <!-- Header with Logos -->
      <div
        class="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-6 flex items-center justify-between"
      >
        <div class="w-20 h-20 md:w-20 md:h-20 flex items-center justify-center">
          <img src="assets\images\BLGF-Seal-HD.png" alt="" />
        </div>
        <div class="flex-1 text-center px-3">
          <h1 class="text-white font-bold text-md md:text-base">
            Your Electronic Official Receipt
          </h1>
        </div>
        <div class="w-20 h-20 md:w-20 md:h-20 flex items-center justify-center">
          <img src="assets\images\Department_of_Finance_(DOF).svg" alt="" />
        </div>
      </div>

      <!-- Status Badge -->
      <div class="flex flex-col items-center pt-6 pb-4">
        <div class="relative mb-3">
          <div
            class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center animate-pulse-check"
          >
            <svg
              class="w-8 h-8 text-green-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fill-rule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
        </div>
        <h2 class="text-xl md:text-2xl font-bold text-gray-900">
          Receipt Issued
        </h2>
        <p class="text-md md:text-lg text-gray-500 mt-1">Official Receipt</p>
      </div>

      <!-- Receipt Details -->
      <div class="px-6 pb-6 space-y-3">
        <!-- Row 1 -->
        <div
          class="flex justify-between items-start border-b border-gray-200 pb-2"
        >
          <span class="text-md font-semibold text-gray-600 uppercase"
            >OR Receipt Number</span
          >
          <span class="text-md md:text-md font-bold text-gray-900 text-right">{{
            receiptData.eor_number
          }}</span>
        </div>

        <!-- Row 3 -->
        <div
          class="flex justify-between items-start border-b border-gray-200 pb-2"
        >
          <span class="text-md font-semibold text-gray-600 uppercase"
            >Date of Transaction</span
          >
          <span class="text-md md:text-md font-bold text-gray-900 text-right">{{
            receiptData.issued_at
          }}</span>
        </div>

        <!-- Row 4 -->
        <div
          class="flex justify-between items-start border-b border-gray-200 pb-2"
        >
          <span class="text-md font-semibold text-gray-600 uppercase"
            >Payor Name</span
          >
          <span class="text-md md:text-md font-bold text-gray-900 text-right">{{
            receiptData.payor_name
          }}</span>
        </div>

        <!-- Row 5 -->
        <div
          class="flex justify-between items-start border-b border-gray-200 pb-2"
        >
          <span class="text-md font-semibold text-gray-600 uppercase"
            >SOA Number</span
          >
          <span class="text-md md:text-md font-bold text-gray-900 text-right">{{
            receiptData.soa_no ?? 'N/A'
          }}</span>
        </div>

        <!-- Row 6 -->
        <div
          class="flex justify-between items-start border-b border-gray-200 pb-2"
        >
          <span class="text-md font-semibold text-gray-600 uppercase"
            >Nature of Payment</span
          >
          <span class="text-md md:text-md font-bold text-gray-900 text-right">
            {{ receiptData?.payment_type?.name }}
        </span>
        </div>

        <!-- Amount Section -->
        <div
          class="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200 my-3"
        >
          <p class="text-md font-semibold text-gray-600 uppercase mb-1">
            Amount
          </p>
          <p class="text-2xl md:text-3xl font-bold text-purple-700">
            ₱ {{ formatAmount(receiptData.amount_paid) }}
          </p>
          <p class="text-md text-gray-700 italic mt-2">
            <!-- {{ formatAmount(receiptData.amount_paid) }} -->
          </p>
        </div>

        <!-- Row 7 -->
        <div
          class="flex justify-between items-start border-b border-gray-200 pb-2"
        >
          <span class="text-md font-semibold text-gray-600 uppercase"
            >Device Code</span
          >
          <span
            class="text-md md:text-md font-bold text-gray-900 text-right font-mono"
            >{{ receiptData.device }}</span
          >
        </div>

        <!-- Row 8 -->
        <div class="flex justify-between items-start">
          <span class="text-md font-semibold text-gray-600 uppercase"
            >Mode of Payment</span
          >
          <span class="text-md md:text-md font-bold text-gray-900"
            >Handheld POS</span
          >
        </div>
        
        <!-- Row 9 -->
        <div class="flex justify-between items-start">
          <span class="text-md font-semibold text-gray-600 uppercase"
            >Status</span
          >
          <span class="text-md md:text-md font-bold text-green-600 uppercase"
            >{{ receiptData.status }}</span
          >
        </div>
        
      </div>

      <!-- Download Button -->
      <div class="px-6 pb-6 no-print">
        <button
          @click="downloadPDF"
          class="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg text-md transition duration-200 flex items-center justify-center gap-2"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Get PDF Receipt
        </button>
      </div>
      <!-- Success Message -->
      <transition name="fade">
        <div
          v-if="successMessage"
          class="mx-6 mb-4 bg-green-50 border-l-4 border-green-500 p-3 rounded text-md text-green-700 font-semibold no-print"
        >
          ✓ {{ successMessage }}
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRuntimeConfig, useCookie } from "#app";
import { useRouter } from "vue-router";

const successMessage = ref("");
const route = useRoute()
const router = useRouter();


const receiptData = ref({});

const config = useRuntimeConfig();
const eor_number = route.params.eor_number
const error = ref(null)
const loading = ref(true)

const formatAmount = (amount) => {
  return new Intl.NumberFormat("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

onMounted(async () => {
  try {
    const response = await fetch(`${config.public.apiBaseUrl}/public/eor/${eor_number}`)

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const result = await response.json()
    receiptData.value = result.data

    } catch (err) {
        router.push('/404', { error: err })
        error.value = err?.data?.message || 'EOR not found'
    } finally {
        loading.value = false
    }
})

const downloadPDF = () => {
  successMessage.value = "PDF downloaded successfully!";
  setTimeout(() => {
    successMessage.value = "";
  }, 3000);
  window.print();
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap");

.font-poppins {
  font-family: "Poppins", sans-serif;
}

@keyframes pulse-check {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(34, 197, 94, 0);
  }
}

.animate-pulse-check {
  animation: pulse-check 2s infinite;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media print {
  .no-print {
    display: none;
  }

  body {
    background: white;
  }
}
</style>
