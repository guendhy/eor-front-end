<template>
  <div class="flex items-center justify-center min-h-screen p-8 bg-white">
    <div class="w-full max-w-md">
      <!-- Logo and Header -->
      <div class="mb-8 text-center">
        <img
          src="assets/images/BLGF-Seal-HD.png"
          alt="BLGF Logo"
          class="h-16 mx-auto mb-4"
        />
        <h1 class="mb-2 text-2xl font-bold text-blue-900">
          Bureau of Local Government Finance
        </h1>
        <p class="text-gray-600">Local Government Services</p>
      </div>

      <!-- Login Form -->
      <form @submit.prevent="handleSubmit" class="space-y-6" novalidate>
        <div class="space-y-4">
          <!-- Email Field -->
          <div>
            <label class="block mb-1 text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              v-model="email"
              type="text"
              required
              class="w-full px-4 py-3 transition-all border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your email"
            />
            <p v-if="emailError" class="mt-1 text-sm text-red-500">
              {{ emailError }}
            </p>
          </div>

          <!-- Password Field -->
          <div>
            <label class="block mb-1 text-sm font-medium text-gray-700">
              Password
            </label>
            <div class="relative">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                required
                class="w-full px-4 py-3 transition-all border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your password"
              />
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="absolute text-gray-500 -translate-y-1/2 right-3 top-1/2 hover:text-gray-700"
              >
                <i
                  class="fas"
                  :class="showPassword ? 'fa-eye-slash' : 'fa-eye'"
                ></i>
              </button>
            </div>
            <p v-if="passwordError" class="mt-1 text-sm text-red-500">
              {{ passwordError }}
            </p>
          </div>
        </div>

        <!-- Remember Me and Forgot Password -->
        <div class="flex items-center justify-between">
          <label class="flex items-center">
            <input
              type="checkbox"
              v-model="rememberMe"
              class="text-blue-900 border-gray-300 rounded focus:ring-blue-500"
            />
            <span class="ml-2 text-sm text-gray-600">Remember Me</span>
          </label>
          <a
            href="#"
            class="text-sm font-medium text-blue-900 hover:text-blue-700"
          >
            Forgot password?
          </a>
        </div>

        <!-- Submit Button -->
        <button
          type="submit"
          :disabled="isLoading"
          class="w-full py-3 text-white transition-colors bg-blue-900 rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
        >
          <span v-if="isLoading">Signing in...</span>
          <span v-else>Sign In</span>
        </button>
      </form>

      <!-- Footer -->
      <div class="pt-6 mt-8 border-t border-gray-200">
        <p class="text-sm text-center text-gray-600">
          By signing in, you agree to our
          <a href="#" class="text-blue-900 hover:text-blue-700"
            >Terms of Service</a
          >
          and
          <a href="#" class="text-blue-900 hover:text-blue-700"
            >Privacy Policy</a
          >
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useRuntimeConfig, useCookie } from "#app"; // Import useCookie

const config = useRuntimeConfig();
const router = useRouter();
const email = ref("");
const password = ref("");
const rememberMe = ref(false);
const showPassword = ref(false);
const emailError = ref("");
const passwordError = ref("");
const isLoading = ref(false);

const handleSubmit = async () => {
  emailError.value = "";
  passwordError.value = "";

  // Basic validation
  if (!email.value.trim()) {
    emailError.value = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    emailError.value = "Please enter a valid email address.";
  }

  if (!password.value.trim()) {
    passwordError.value = "Password is required.";
  }

  if (emailError.value || passwordError.value) return;

  try {
    isLoading.value = true;
    
    const response = await fetch(`${config.public.apiBaseUrl}/login-admin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    });

    const data = await response.json(); // Parse JSON before using

    if (response.ok) {
      useCookie("access_token").value = data.access_token; // Store token properly
      
      // Redirect to dashboard after successful login
      router.push("/dashboard");
    } else {
      if (data.message.includes("email")) emailError.value = "Invalid email.";
      if (data.message.includes("password"))
        passwordError.value = "Invalid password.";
      if (!emailError.value && !passwordError.value) {
        emailError.value = "Invalid credentials.";
      }
    }
  } catch (error) {
    console.error("Login error:", error);
    emailError.value = "An error occurred. Please try again.";
  } finally {
    isLoading.value = false;
  }
};
</script>

