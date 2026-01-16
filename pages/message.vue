<template>
  <div class="flex items-center justify-center min-h-screen bg-gray-100">
    <div class="bg-white p-8 rounded-lg shadow-md text-center w-96">
      <h2 class="text-2xl font-bold mb-4">Thank You!</h2>
      <p class="text-gray-600 mb-6">
        Your request has been received. Please wait for a confirmation email,
        which will be sent to your account.
      </p>
      <button
        class="bg-sky-800 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        @click="goHome"
      >
        Back to Home
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "ThankYouPage",
  methods: {
    goHome() {
      this.$router.push("/");
    },
  },
};
</script>
