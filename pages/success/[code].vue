<template>
    <!-- Payment Success Page -->
    <main
        v-if="receiptData"
      class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gradient-to-br from-yellow-50 to-orange-50"
    >
      <div class="text-center">
        <div class="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div class="mb-8">
            <div
              class="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <i class="fas fa-check-circle text-4xl text-green-500"></i>
            </div>
            <h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Payment Successful!
            </h1>
            <p class="text-lg text-gray-600 mb-8">
              Your payment has been processed successfully. An electronic
              receipt has been sent to your email address.
            </p>
          </div>

          <div class="bg-green-50 rounded-lg p-6 mb-8 text-left">
            <h3 class="font-bold text-lg text-green-900 mb-4">
              Transaction Details
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span class="text-sm text-gray-600">Transaction ID:</span>
                <p class="font-medium text-gray-900">{{ receiptData.data.transaction_hash }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-600">Date & Time:</span>
                <p class="font-medium text-gray-900">{{ receiptData.data.updated_at }}</p>
              </div>
              <div>
                <span class="text-sm text-gray-600">Payment Method:</span>
                <p class="font-medium text-gray-900">Online Payment</p>
              </div>
              <div>
                <span class="text-sm text-gray-600">Status:</span>
                <p class="font-medium text-green-600">{{ receiptData.data.status}}</p>
              </div>
              <div>
                <span class="text-sm text-gray-600">Amount Paid:</span>
                <p class="font-bold text-xl text-green-600">
                  ₱{{ formatAmount(receiptData.data.amount) }}
                </p>
              </div>
              <div>
                <span class="text-sm text-gray-600">Receipt:</span>
                <p class="font-medium text-blue-600">
                  <!-- Sent to {{ formData.email_address }} -->
                </p>
              </div>
            </div>
          </div>

          <div class="space-y-4">
            <button
              @click="downloadReceipt"
              class="bg-blue-900 hover:bg-blue-800 text-white font-bold py-3 px-8 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200 mr-4"
            >
              <i class="fas fa-download mr-2"></i>
              Download Receipt
            </button>
            <nuxt-link
              to="/payment"
              class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200"
            >
              <i class="fas fa-plus mr-2"></i>
              Make New Payment
        </nuxt-link>
          </div>

          <div class="mt-8 p-4 bg-yellow-50 rounded-lg">
            <p class="text-sm text-yellow-800">
              <i class="fas fa-info-circle mr-2"></i>
              Keep your transaction ID for future reference. If you have any
              questions, please contact our support team.
            </p>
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
const router = useRouter()
const isLoading = ref(false)
const errorMessage = ref(null)

const receiptData = ref({})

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

const formatAmount = (amount) => {
  if (!amount) return '0.00'
  return parseFloat(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const downloadReceipt = () => {
  window.print()
}

</script>