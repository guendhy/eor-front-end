<template>
  <div class="min-h-screen font-sans bg-gray-100">
    <HeaderComponent />

    <div class="flex">
      <!-- Sidebar-->
      <aside class="w-48 h-full p-4 md:w-56 lg:w-64 xl:w-72 md:p-6 lg:p-8">
        <nav class="space-y-3 md:space-y-4">
          <button
            @click="selectedSection = 'Home'"
            :class="{
              'bg-blue-900 text-white': selectedSection === 'Home',
              'bg-gray-300 text-gray-700': selectedSection !== 'Home',
            }"
            class="flex items-center w-full gap-3 px-3 py-2 text-base text-left transition duration-300 ease-in-out rounded-lg md:gap-4 md:py-3 md:px-4 md:text-lg lg:text-xl hover:bg-slate-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
              <path
                d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
              />
            </svg>
            Home
          </button>

          <button
            @click="selectedSection = 'LGU'"
            :class="{
              'bg-blue-900 text-white': selectedSection === 'LGU',
              'bg-gray-300 text-gray-700': selectedSection !== 'LGU',
            }"
            class="flex items-center w-full gap-3 px-3 py-2 text-base text-left transition duration-300 ease-in-out rounded-lg md:gap-4 md:py-3 md:px-4 md:text-lg lg:text-xl hover:bg-slate-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="3" x2="21" y1="22" y2="22" />
              <line x1="6" x2="6" y1="18" y2="11" />
              <line x1="10" x2="10" y1="18" y2="11" />
              <line x1="14" x2="14" y1="18" y2="11" />
              <line x1="18" x2="18" y1="18" y2="11" />
              <polygon points="12 2 20 7 4 7" />
            </svg>
            LGU
          </button>

          <button
            @click="selectedSection = 'EOR Series Applied'"
            :class="{
              'bg-blue-900 text-white':
                selectedSection === 'EOR Series Applied',
              'bg-gray-300 text-gray-700':
                selectedSection !== 'EOR Series Applied',
            }"
            class="flex items-center w-full gap-3 px-3 py-2 text-base text-left transition duration-300 ease-in-out rounded-lg md:gap-4 md:py-3 md:px-4 md:text-lg lg:text-xl hover:bg-slate-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="3" x2="21" y1="22" y2="22" />
              <line x1="6" x2="6" y1="18" y2="11" />
              <line x1="10" x2="10" y1="18" y2="11" />
              <line x1="14" x2="14" y1="18" y2="11" />
              <line x1="18" x2="18" y1="18" y2="11" />
              <polygon points="12 2 20 7 4 7" />
            </svg>
            EOR Series Applied
          </button>

          <button
            @click="showLogoutModal = true"
            class="flex items-center w-full gap-3 px-3 py-2 mt-8 text-base text-left text-red-600 transition duration-300 ease-in-out bg-gray-200 rounded-lg md:gap-4 md:py-3 md:px-4 md:text-lg lg:text-xl hover:bg-red-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Logout
          </button>
        </nav>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 p-4 overflow-auto md:p-6 lg:p-8 xl:p-10">
        <div v-if="selectedSection === 'Home'">
          <HomeSection />
        </div>
        <div v-if="selectedSection === 'LGU'">
          <LGUSection />
        </div>
        <div v-if="selectedSection === 'EOR Series Applied'">
          <EORSeriesApplied />
        </div>
      </main>
    </div>

    <!-- Logout Confirmation Modal -->
    <Teleport to="body">
      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="showLogoutModal"
          class="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          @click="showLogoutModal = false"
        ></div>
      </transition>

      <transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="translate-y-4 opacity-0 sm:translate-y-0 sm:scale-95"
        enter-to-class="translate-y-0 opacity-100 sm:scale-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="translate-y-0 opacity-100 sm:scale-100"
        leave-to-class="translate-y-4 opacity-0 sm:translate-y-0 sm:scale-95"
      >
        <div
          v-if="showLogoutModal"
          class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div
            class="relative w-full max-w-sm overflow-hidden bg-white rounded-lg shadow-xl sm:my-8"
            @click.stop
          >
            <div class="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div class="sm:flex sm:items-start">
                <div
                  class="flex items-center justify-center flex-shrink-0 mx-auto sm:mx-0"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ff0000"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-circle-alert"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" x2="12" y1="8" y2="12" />
                    <line x1="12" x2="12.01" y1="16" y2="16" />
                  </svg>
                </div>
                <div class="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                  <h3
                    id="modal-title"
                    class="text-lg font-medium leading-6 text-gray-900"
                  >
                    Confirm Logout
                  </h3>
                  <div class="mt-2">
                    <p class="text-sm text-gray-500">
                      Are you sure you want to logout from your account?
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="px-4 py-3 bg-gray-50 sm:flex sm:flex-row-reverse sm:px-6"
            >
              <button
                type="button"
                class="inline-flex justify-center w-full px-4 py-2 text-base font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm"
                @click="logout"
              >
                Logout
              </button>
              <button
                type="button"
                class="inline-flex justify-center w-full px-4 py-2 mt-3 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                @click="showLogoutModal = false"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useRuntimeConfig } from "#app";
import { useCookie } from "#app";
import HomeSection from "@/components/HomeSection.vue";
import LGUSection from "@/components/LGUSection.vue";
import HeaderComponent from "@/components/HeaderComponent.vue";
import EORSeriesApplied from "@/components/EORSeriesApplied.vue";

const config = useRuntimeConfig();
const selectedSection = ref("Home");
const showLogoutModal = ref(false);
const router = useRouter();
const accessTokenCookie = useCookie("access_token");

const logout = async () => {
  try {
    const token = accessTokenCookie.value;
    if (!token) {
      console.error("No access token found");
      return;
    }

    const response = await fetch(`${config.public.apiBaseUrl}/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Logout failed:", errorData);
      throw new Error(errorData.message || "Logout failed");
    }

    accessTokenCookie.value = undefined;
    localStorage.removeItem("access_token");

    router.push("/admin");
  } catch (error) {
    console.error("Error during logout:", error);
  } finally {
    showLogoutModal.value = false;
  }
};

definePageMeta({
  middleware: "auth-admin",
});
</script>

<style>
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap");

* {
  font-family: "DM Sans", sans-serif;
}

button {
  transition: all 0.3s ease-in-out;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 50;
  animation: fadeIn 0.2s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.modal {
  background: white;
  padding: 24px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  max-width: 90%;
  width: 320px;
}

.modal-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 16px;
}

.confirm-button {
  background: #e53e3e;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 500;
}

.confirm-button:hover {
  background: #c53030;
}

.cancel-button {
  background: #718096;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
  font-weight: 500;
}

.cancel-button:hover {
  background: #4a5568;
}
</style>
