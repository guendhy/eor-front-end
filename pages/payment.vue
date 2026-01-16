<!-- The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work. -->
<template>
  <div class="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
    <!-- Header -->
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="container mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <a class="flex items-center space-x-4" href="/" data-discover="true">
            <img alt="Bureau of Local Government Finance" class="h-12 w-12 object-contain" src="/logo.png">
            <div>
              <h1 class="text-xl font-bold text-gray-900">BLGF eOR System</h1><p class="text-xs text-gray-600">Electronic Official Receipt Platform</p>
            </div>
          </a>
          <a class="text-gray-700 hover:text-yellow-600 transition-colors" href="/" data-discover="true">
            <i class="ri-arrow-left-line mr-2"></i>Back to Home</a>
          </div>
        </div>
    </nav>
    <!-- Main Content -->
    <main
      class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      v-if="currentPage === 'payment'"
    >
      <!-- Title Section -->
      <div class="text-center mb-12">
        <div
          class="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full text-sm font-medium text-yellow-800 mb-6"
        >
          <i class="fas fa-building mr-2"></i>
          Bureau of Local Government Finance
        </div>
        <h1 class="text-5xl font-bold text-gray-900 mb-6">
          Electronic <span class="text-yellow-600">Payment</span><br />
          <span class="text-purple-600">Collection System Facility</span>
        </h1>
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Secure online payment system for local government taxes and fees.
          Complete your payment in just a few simple steps with our trusted
          platform.
        </p>
      </div>
      <!-- Progress Steps -->
      <div class="mb-8">
        <!-- Desktop Stepper -->
        <div class="hidden md:flex items-center justify-center">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="flex items-center"
          >
            <div
              :class="[
'flex items-center justify-center w-10 h-10 rounded-full border-2 text-sm font-medium',
currentStep > index ? 'bg-green-500 border-green-500 text-white' :
currentStep === index ? 'bg-blue-900 border-blue-900 text-white' :
'bg-white border-gray-300 text-gray-500'
]"
            >
              <i v-if="currentStep > index" class="fas fa-check"></i>
              <span v-else>{{ index + 1 }}</span>
            </div>
            <div class="ml-3 mr-8">
              <p
                :class="[
'text-sm font-medium whitespace-nowrap',
currentStep >= index ? 'text-gray-900' : 'text-gray-500'
]"
              >
                {{ step.title }}
              </p>
            </div>
            <div
              v-if="index < steps.length - 1"
              class="w-16 h-0.5 bg-gray-300 mr-8"
            ></div>
          </div>
        </div>
        <!-- Mobile Stepper -->
        <div class="md:hidden">
          <div class="flex items-center justify-between mb-4">
            <div
              v-for="(step, index) in steps"
              :key="index"
              class="flex flex-col items-center flex-1"
            >
              <div
                :class="[
'flex items-center justify-center w-8 h-8 rounded-full border-2 text-xs font-medium mb-2',
currentStep > index ? 'bg-green-500 border-green-500 text-white' :
currentStep === index ? 'bg-blue-900 border-blue-900 text-white' :
'bg-white border-gray-300 text-gray-500'
]"
              >
                <i v-if="currentStep > index" class="fas fa-check text-xs"></i>
                <span v-else>{{ index + 1 }}</span>
              </div>
              <p
                :class="[
'text-xs font-medium text-center px-1',
currentStep >= index ? 'text-gray-900' : 'text-gray-500'
]"
              >
                {{ step.title }}
              </p>
            </div>
          </div>
          <div class="flex justify-between items-center px-4">
            <div v-for="(step, index) in steps" :key="index" class="flex-1">
              <div
                v-if="index < steps.length - 1"
                :class="[
'h-0.5 mr-4',
currentStep > index ? 'bg-green-500' : 'bg-gray-300'
]"
              ></div>
            </div>
          </div>
        </div>
      </div>
      <!-- Form Container -->
      <div class="bg-white rounded-lg shadow-lg p-8">
        <!-- Step 1: Payment Details -->
        <div v-if="currentStep === 0" class="space-y-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Payment Details</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Local Government Unit (LGU) *
              </label>
              <div class="relative">
                <select
                  v-model="formData.lgu_id"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="">Select LGU</option>
                  <option value="1">Quezon City</option>
                  <option value="22">Pasay City</option>
                  <option value="41">Pasig City</option>
                  <option value="5">Mati City</option>
                </select>
                <i
                  class="fas fa-chevron-down absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                ></i>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Payment Type *
              </label>
              <div class="space-y-2">
                <label class="flex items-center">
                  <input
                    type="radio"
                    v-model="formData.payment_type_id"
                    value="3"
                    class="mr-2 text-blue-600"
                  />
                  <span class="text-sm">Real Property Tax</span>
                </label>
                <label class="flex items-center">
                  <input
                    type="radio"
                    v-model="formData.payment_type_id"
                    value="2"
                    class="mr-2 text-blue-600"
                  />
                  <span class="text-sm">Business Permit</span>
                </label>
                <label class="flex items-center">
                  <input
                    type="radio"
                    v-model="formData.payment_type_id"
                    value="1"
                    class="mr-2 text-blue-600"
                  />
                  <span class="text-sm">Fees & Charges</span>
                </label>
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Reference No. (Optional)
              </label>
              <input
                type="text"
                v-model="formData.referenceNo"
                placeholder="Enter reference number"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Amount (PHP) *
              </label>
              <div class="relative">
                <span
                  class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"
                  >₱</span
                >
                <input
                  type="number"
                  v-model="formData.amount"
                  placeholder="0.00"
                  class="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Taxpayer's Name *
              </label>
              <input
                type="text"
                v-model="formData.payor_name"
                placeholder="Enter full name"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
        <!-- Step 2: Contact Information -->
        <div v-if="currentStep === 1" class="space-y-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">
            Contact Information
          </h2>
          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Address *
              </label>
              <textarea
                v-model="formData.address"
                rows="3"
                placeholder="Enter complete address"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              ></textarea>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  v-model="formData.contact_no"
                  placeholder="+63 9XX XXX XXXX"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  v-model="formData.email_address"
                  placeholder="your.email@example.com"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        </div>
        <!-- Step 3: Review Payment -->
        <div v-if="currentStep === 2" class="space-y-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">
            Review Payment Details
          </h2>
          <div class="bg-gray-50 rounded-lg p-6 space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 class="font-medium text-gray-900">Local Government Unit</h3>
                <p class="text-gray-600">{{ getLGUName(formData.lgu_id) }}</p>
              </div>
              <div>
                <h3 class="font-medium text-gray-900">Payment Type</h3>
                <p class="text-gray-600">{{ getPaymentTypeText() }}</p>
              </div>
              <div>
                <h3 class="font-medium text-gray-900">Reference Number</h3>
                <p class="text-gray-600">{{ formData.referenceNo || 'N/A' }}</p>
              </div>
              <div>
                <h3 class="font-medium text-gray-900">Amount</h3>
                <p class="text-xl font-bold text-green-600">
                  ₱{{ formatAmount(formData.amount) }}
                </p>
              </div>
              <div>
                <h3 class="font-medium text-gray-900">Taxpayer's Name</h3>
                <p class="text-gray-600">{{ formData.payor_name }}</p>
              </div>
              <div>
                <h3 class="font-medium text-gray-900">Email Address</h3>
                <p class="text-gray-600">{{ formData.email_address }}</p>
              </div>
              <div class="md:col-span-2">
                <h3 class="font-medium text-gray-900">Address</h3>
                <p class="text-gray-600">{{ formData.address }}</p>
              </div>
              <div>
                <h3 class="font-medium text-gray-900">Contact Number</h3>
                <p class="text-gray-600">{{ formData.contact_no }}</p>
              </div>
            </div>
          </div>
        </div>
        <!-- Step 4: Proceed to Payment -->
        <div v-if="currentStep === 3" class="text-center space-y-6">
          <div class="mb-8">
            <i class="fas fa-check-circle text-6xl text-green-500 mb-4"></i>
            <h2 class="text-2xl font-bold text-gray-900 mb-4">
              Payment Confirmation
            </h2>
            <p class="text-gray-600">
              Your payment details have been verified. Click the button below to
              proceed with secure payment processing.
            </p>
          </div>
          <div class="bg-blue-50 rounded-lg p-6 mb-6">
            <h3 class="font-bold text-lg text-blue-900 mb-4">
              Payment Summary
            </h3>
            <div class="space-y-3">
              <div class="flex justify-between items-center">
                <span class="text-gray-700">Base Amount:</span>
                <span class="text-gray-900"
                  >₱{{ formatAmount(formData.amount) }}</span
                >
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-700">Convenience Fee:</span>
                <span class="text-gray-900"
                  >₱{{ formatAmount(getConvenienceFee()) }}</span
                >
              </div>
              <div class="flex justify-between items-center">
                <span class="text-gray-700">System Admin Fee:</span>
                <span class="text-gray-900">₱50.00</span>
              </div>
              <hr class="border-blue-200" />
              <div class="flex justify-between items-center text-lg font-bold">
                <span class="text-blue-900">Total Amount:</span>
                <span class="text-blue-900"
                  >₱{{ formatAmount(getTotalAmount()) }}</span
                >
              </div>
            </div>
          </div>
          <button
            @click="processPayment"
            class="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200"
          >
            <i class="fas fa-credit-card mr-2"></i>
            Proceed to Secure Payment
          </button>
        </div>
        <!-- Navigation Buttons -->
        <div class="flex justify-between mt-8 pt-6 border-t border-gray-200">
          <button
            v-if="currentStep > 0"
            @click="previousStep"
            class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-3 px-6 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200"
          >
            <i class="fas fa-arrow-left mr-2"></i>
            Previous
          </button>
          <div v-else></div>
          <button
            v-if="currentStep < 3"
            @click="nextStep"
            :disabled="!isStepValid()"
            :class="[
'font-medium py-3 px-6 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200',
isStepValid() ? 'bg-blue-900 hover:bg-blue-800 text-white' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
]"
          >
            Next
            <i class="fas fa-arrow-right ml-2"></i>
          </button>
        </div>
      </div>
      <!-- Trust Indicators -->
      <div class="mt-16 bg-white rounded-lg shadow-lg p-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div class="flex flex-col items-center">
            <div
              class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4"
            >
              <i class="fas fa-shield-alt text-2xl text-green-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">
              Secure Payments
            </h3>
            <p class="text-gray-600">
              Bank-level encryption and security protocols protect your payment
              information and personal data.
            </p>
          </div>
          <div class="flex flex-col items-center">
            <div
              class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4"
            >
              <i class="fas fa-bolt text-2xl text-blue-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">
              Instant Processing
            </h3>
            <p class="text-gray-600">
              Real-time payment processing with immediate confirmation and
              electronic receipt generation.
            </p>
          </div>
          <div class="flex flex-col items-center">
            <div
              class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4"
            >
              <i class="fas fa-headset text-2xl text-purple-600"></i>
            </div>
            <h3 class="text-xl font-bold text-gray-900 mb-2">24/7 Support</h3>
            <p class="text-gray-600">
              Round-the-clock customer support available to assist with any
              payment-related inquiries.
            </p>
          </div>
        </div>
      </div>
    </main>

    <!-- Server Error Popup -->
    <div
      v-if="showServerErrorPopup"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div class="flex items-center mb-4">
          <div
            class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4"
          >
            <i
              class="fas fa-exclamation-triangle text-2xl text-red-500"
            ></i>
          </div>
          <div>
            <h3 class="text-lg font-bold text-gray-900">
              Validation Error
            </h3>
            <p class="text-sm text-gray-600">
              Please resolve the following issues
            </p>
          </div>
        </div>
        <div class="mb-6">
          <ul class="space-y-2">
            <li
              v-for="error in serverErrors.errors"
              :key="error"
              class="flex items-start"
            >
              <i
                class="fas fa-times-circle text-red-500 mr-2 mt-0.5 text-sm uppercase"
              ></i>
              <span class="text-sm text-gray-700">{{ error[0] }}</span>
            </li>
          </ul>
        </div>
        <div class="flex justify-end space-x-3">
          <button
            @click="closeErrorPopup"
            class="bg-gray-500 hover:bg-gray-600 text-white font-medium py-2 px-4 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200"
          >
            <i class="fas fa-times mr-1"></i>
            Close
          </button>
          <button
            @click="closeErrorPopup"
            class="bg-blue-900 hover:bg-blue-800 text-white font-medium py-2 px-4 rounded-lg whitespace-nowrap cursor-pointer transition-colors duration-200"
          >
            <i class="fas fa-edit mr-1"></i>
            Edit Details
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRuntimeConfig } from '#app'

// Nuxt composables
const router = useRouter()
const config = useRuntimeConfig()

// State
const currentPage = ref('payment') // 'payment', 'success', 'failed'
const currentStep = ref(0)
const loading = ref(false)
const errors = reactive({
  message: '',
  general: ''
})

// Step data
const steps = [
  { title: 'Payment Details' },
  { title: 'Contact Info' },
  { title: 'Review Payment' },
  { title: 'Proceed to Payment' },
]

// Form data
const formData = reactive({
  lgu_id: '',
  payment_type_id: '',
  referenceNo: '',
  amount: '',
  taxpayerName: '',
  address: '',
  contact_no: '',
  email_address: '',
})

// Transaction state
const transactionId = ref('')
const transactionDate = ref('')
const errorCode = ref('')
const errorReason = ref('')
const showServerErrorPopup =  ref(false)
const serverErrors = ref([])
const checkout_url = ref()

/**
 * ========== METHODS ==========
 */

const nextStep = () => {
  if (isStepValid() && currentStep.value < 3) {
    currentStep.value++
  }
}

const previousStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const closeErrorPopup = () => {
  showServerErrorPopup.value = false
  serverErrors.value = []
  currentStep.value = 1
}

const isStepValid = () => {
  switch (currentStep.value) {
    case 0:
      return (
        formData.lgu_id &&
        formData.payment_type_id &&
        formData.amount &&
        formData.payor_name
      )
    case 1:
      return (
        formData.address &&
        formData.contact_no &&
        formData.email_address
      )
    case 2:
      return true
    default:
      return false
  }
}

const getLGUName = (value) => {
  const lguMap = {
    1: 'Quezon City',
    22: 'Pasay City',
    41: 'Pasig City',
    5: 'Mati City',
  }
  return lguMap[value] || value
}

const getPaymentTypeText = () => {
  const typeMap = {
    3: 'Real Property Tax',
    2 : 'Business Permit',
    1 : 'Fees & Charges',
  }
  return typeMap[formData.payment_type_id] || ''
}

const formatAmount = (amount) => {
  if (!amount) return '0.00'
  return parseFloat(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

const getConvenienceFee = () => {
  const baseAmount = parseFloat(formData.amount) || 0
  return baseAmount * 0.020
}

const getTotalAmount = () => {
  const baseAmount = parseFloat(formData.amount) || 0
  const convenienceFee = getConvenienceFee()
  const systemAdminFee = 50
  return baseAmount + convenienceFee + systemAdminFee
}

const simulatePaymentGateway = () => {
  transactionId.value = 'TXN' + Date.now()
  transactionDate.value = new Date().toLocaleString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  const isSuccess = Math.random() > 0.2

  setTimeout(() => {
    if (isSuccess) {
      currentPage.value = 'success'
    } else {
      errorCode.value = 'E' + Math.floor(Math.random() * 9000 + 1000)
      const errorMessages = [
        'Insufficient funds',
        'Card declined by bank',
        'Payment timeout',
        'Invalid card details',
        'Network connection error',
      ]
      errorReason.value =
        errorMessages[Math.floor(Math.random() * errorMessages.length)]
      currentPage.value = 'failed'
    }
  }, 2000)
}

const processPayment = () => {
  submit()
  // simulatePaymentGateway()
}

const submit = async () => {
  loading.value = true
  errors.message = ''
  errors.general = ''

  try {
    const response = await $fetch(`${config.public.apiBaseUrl}/checkout/initiate`, {
      method: 'POST',
      body: formData,
    })
    console.log('Submit Response:', response)
    checkout_url.value = response?.checkout_url
  } catch (err) {
    console.log(err.response._data)
    showServerErrorPopup.value = true

    errors.general = 'Error while submitting the form:', err
    serverErrors.value = err.response._data
    // router.push('/error')
  } finally {
    loading.value = false
  }
}

const showPaymentForm = () => {
  currentPage.value = 'payment'
  currentStep.value = 0
  resetForm()
}

const makeNewPayment = () => {
  currentPage.value = 'payment'
  currentStep.value = 0
  resetForm()
}

const retryPayment = () => {
  simulatePaymentGateway()
}

watch(checkout_url, () => {
  window.location.href = checkout_url.value
});

const resetForm = () => {
  Object.assign(formData, {
    lgu_id: '',
    payment_type_id: '',
    referenceNo: '',
    amount: '',
    payor_name: '',
    address: '',
    contact_no: '',
    email_address: '',
  })
}

const downloadReceipt = () => {
  const receiptContent = `
  BLGF eOR System - Official Receipt
  =================================
  Transaction ID: ${transactionId.value}
  Date: ${transactionDate.value}
  Taxpayer: ${formData.payor_name}
  LGU: ${getLGUName(formData.lgu_id)}
  Payment Type: ${getPaymentTypeText()}
  Amount: ₱${formatAmount(getTotalAmount())}
  Status: PAID
  =================================
    `
    const blob = new Blob([receiptContent], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Receipt_${transactionId.value}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
}
</script>

<style scoped>
input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
input[type="number"] {
  -moz-appearance: textfield;
}
select {
  background-image: none;
}
</style>
