<template>
    <!-- Payment Failed Page -->
    <main
      class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-yellow-50 to-orange-50"
      v-if="currentPage === 'failed'"
    >
      <div class="text-center">
        <div class="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div class="mb-8">
            <div
              class="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <i class="fas fa-times-circle text-4xl text-red-500"></i>
            </div>
            <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Payment Expired
            </h1>
            <p class="text-lg text-gray-600 mb-8">
              We're sorry, but your payment could not be processed at this time.
              Please try again or use a different payment method.
            </p>
          </div>

          <div class="bg-red-50 rounded-lg p-6 mb-8 text-left">
            <h3 class="font-bold text-lg text-red-900 mb-4">Error Details</h3>
            <div class="space-y-3">
              <!-- <div class="flex justify-between items-center">
                <span class="text-gray-700">Error Code:</span>
                <span class="font-medium text-red-600"></span>
              </div> -->
              <div class="flex justify-between items-center">
                <span class="text-gray-700">Reason:</span>
                <span class="font-medium text-gray-900">{{ errorMessage }}</span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-700">Attempted Amount:</span>
                <span class="font-medium text-gray-900">
                  ₱{{ formatAmount(receiptData.data.amount) }}
                </span>
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-700">Date & Time:</span>
                <span class="font-medium text-gray-900"
                  >{{ receiptData.data.created_at }}</span
                >
              </div>
            </div>
          </div>

          <div class="space-y-4">
            <nuxt-link
              to="/payment"
              class="bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200 mr-4"
            >
              <i class="fas fa-redo mr-2"></i>
              Try Again
            </nuxt-link>
            <nuxt-link
              to="/payment"
              class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200"
            >
              <i class="fas fa-arrow-left mr-2"></i>
              Back to Payment Form
            </nuxt-link>
          </div>

          <div class="mt-8">
            <div class="bg-blue-50 rounded-lg p-6 mb-4">
              <h4 class="font-bold text-blue-900 mb-3">Common Solutions:</h4>
              <ul class="text-left text-sm text-blue-800 space-y-2">
                <li class="flex items-start">
                  <i class="fas fa-check text-blue-600 mr-2 mt-1 text-xs"></i>
                  Check if your card has sufficient funds
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-blue-600 mr-2 mt-1 text-xs"></i>
                  Verify your card details are correct
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-blue-600 mr-2 mt-1 text-xs"></i>
                  Ensure your internet connection is stable
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-blue-600 mr-2 mt-1 text-xs"></i>
                  Try using a different payment method
                </li>
              </ul>
            </div>

            <div class="p-4 bg-gray-50 rounded-lg">
              <p class="text-sm text-gray-700">
                <i class="fas fa-headset mr-2"></i>
                Need help? Contact our support team at
                <strong>support@blgf.gov.ph</strong> or call
                <strong>(02) 8123-4567</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRuntimeConfig } from "#app";
import { useRouter } from "vue-router";

const route = useRoute()
const isLoading = ref(false)
const errorMessage = ref(null)
const receiptData = ref([])

const currentPage = ref('failed')

const config = useRuntimeConfig()
const transaction_code = route.params.code

const { data } = await useFetch(
  `${config.public.apiBaseUrl}/public/${transaction_code}`,
  {
    key: `receipt-${transaction_code}`, // cache key
    server: true, // enable SSR
    lazy: false,  // fetch immediately
  }
);
receiptData.value = data.value
errorMessage.value = 'Payment link has been Expired!'

const formatAmount = (amount) => {
  if (!amount) return '0.00'
  return parseFloat(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

</script>