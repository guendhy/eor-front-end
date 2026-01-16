<template>
  <div class="min-h-screen bg-gray-50">
    <HeaderComponent />

    <main class="container py-8 mx-auto">
      <h1 class="mb-6 text-2xl font-bold text-black">APPLICATION FORM</h1>

      <section
        class="p-10 mb-8 bg-white border border-gray-300 rounded-md shadow-md"
      >
        <form @submit.prevent="handleSubmit">
          <h2 class="mb-4 text-lg font-bold text-black">INFORMATION</h2>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <!-- Region Dropdown -->
            <div>
              <label for="region" class="block text-sm font-medium text-black"
                >Region</label
              >
              <select
                v-model="formData.region_id"
                id="region"
                name="region"
                class="block w-full h-10 pl-3 mt-1 border rounded-md focus:ring-blue-100 focus:border-gray-400"
                :class="errors.region_id ? 'border-red-300' : 'border-gray-300'"
              >
                <option value="" disabled selected>Select a Region</option>
                <option
                  v-for="(region, index) in regions"
                  :key="index"
                  :value="region"
                >
                  {{ region }}
                </option>
              </select>
              <p v-if="errors.region_id" class="mt-2 text-sm text-red-500">
                {{ errors.region_id }}
              </p>
            </div>

            <!-- LGU Dropdown -->
            <div>
              <label for="lgu" class="block text-sm font-medium text-black"
                >LGU</label
              >
              <select
                v-model="formData.lgu_name"
                id="lgu"
                name="lgu"
                class="block w-full h-10 pl-3 mt-1 border rounded-md focus:ring-blue-100 focus:border-gray-400"
                :disabled="lguList.length === 0"
              >
                <option value="" disabled selected>Select an LGU</option>
                <option
                  v-if="lguList.length > 0"
                  v-for="lgu in lguList"
                  :key="lgu.id"
                  :value="lgu.id"
                >
                  {{ lgu.lgu_name }}
                </option>
              </select>

              <p v-if="errors.lgu_name" class="mt-2 text-sm text-red-500">
                {{ errors.lgu_name }}
              </p>
            </div>

            <div>
              <label
                for="lgu_email_address"
                class="block text-sm font-medium text-black"
              >
                Email Address
              </label>
              <input
                type="email"
                v-model="formData.lgu_email_address"
                id="lgu_email_address"
                name="lgu_email_address"
                ref="lgu_email_address"
                class="block w-full h-10 pl-3 mt-1 border rounded-md focus:ring-blue-100 focus:border-gray-400"
                :class="
                  errors.lgu_email_address
                    ? 'border-red-300'
                    : 'border-gray-300'
                "
                @input="
                  () => {
                    clearError('lgu_email_address');
                  }
                "
              />
              <p
                v-if="errors.lgu_email_address"
                class="mt-2 text-sm text-red-500"
              >
                {{ errors.lgu_email_address }}
              </p>
            </div>
            <div>
              <label
                for="contact_number"
                class="block text-sm font-medium text-black"
              >
                Contact Number
              </label>
              <input
                type="text"
                v-model="formData.contact_number"
                id="contact_number"
                name="contact_number"
                ref="contact_number"
                class="block w-full h-10 pl-3 mt-1 border rounded-md focus:ring-blue-100 focus:border-gray-400"
                :class="
                  errors.contact_number ? 'border-red-300' : 'border-gray-300'
                "
                @input="clearError('contact_number')"
              />
              <p v-if="errors.contact_number" class="mt-2 text-sm text-red-500">
                {{ errors.contact_number }}
              </p>
            </div>
          </div>
          <div>
            <label
              for="address"
              class="block mt-8 text-sm font-medium text-black"
            >
              Address
            </label>
            <textarea
              v-model="formData.address"
              id="address"
              name="address"
              ref="address"
              class="block w-full h-10 h-20 pl-3 mt-1 border rounded-md focus:ring-blue-100 focus:border-gray-400"
              :class="errors.address ? 'border-red-300' : 'border-gray-300'"
              @input="clearError('address')"
            ></textarea>
            <p v-if="errors.address" class="mt-2 text-sm text-red-500">
              {{ errors.address }}
            </p>
          </div>
          <div class="grid grid-cols-1 gap-4 mt-8 md:grid-cols-3">
            <!-- Document Upload -->
            <div class="mt-8">
              <label
                for="document"
                class="block mb-2 text-sm font-medium text-center text-black"
              >
                Latest BLGF Certification of Compliance
              </label>
              <div
                class="flex flex-col items-center justify-center p-20 border-2 border-gray-300 border-dashed rounded-md hover:border-gray-400 focus-within:border-blue-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8c8787"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-file-up"
                >
                  <path
                    d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
                  />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  <path d="M12 12v6" />
                  <path d="m15 15-3-3-3 3" />
                </svg>
                <p class="mb-2 text-sm text-center text-gray-500">
                  Choose a file or drag and drop it here PDF file up to 5 MB.
                </p>
                <label
                  for="document"
                  class="px-4 py-2 text-sm font-medium text-white bg-blue-900 rounded-md cursor-pointer hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300"
                >
                  Browse File
                </label>
                <input
                  type="file"
                  id="document"
                  name="document"
                  class="sr-only"
                  @change="handleDocumentUpload"
                  accept=".pdf,.jpeg,.png,.csv"
                />
                <p
                  v-if="selectedDocumentName"
                  class="mt-2 text-sm text-center text-gray-600"
                >
                  Selected File: {{ selectedDocumentName }}
                </p>
              </div>
              <p v-if="errors.document" class="mt-2 text-sm text-red-500">
                {{ errors.document }}
              </p>
            </div>

            <!-- Attachment Upload -->
            <div class="mt-8">
              <label
                for="attachment"
                class="block mb-2 text-sm font-medium text-center text-black"
              >
                Sworn Statement of the Treasurer
              </label>
              <div
                class="flex flex-col items-center justify-center p-20 border-2 border-gray-300 border-dashed rounded-md hover:border-gray-400 focus-within:border-blue-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8c8787"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-file-up"
                >
                  <path
                    d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
                  />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  <path d="M12 12v6" />
                  <path d="m15 15-3-3-3 3" />
                </svg>
                <p class="mb-2 text-sm text-center text-gray-500">
                  Choose a file or drag and drop it here PDF file up to 5 MB.
                </p>
                <label
                  for="attachment"
                  bg-blue-900
                  class="px-4 py-2 text-sm font-medium text-white bg-blue-900 rounded-md cursor-pointer hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300"
                >
                  Browse File
                </label>
                <input
                  type="file"
                  id="attachment"
                  name="attachment"
                  class="sr-only"
                  @change="handleAttachmentUpload"
                  accept=".pdf,.jpeg,.png,.csv"
                />
                <p
                  v-if="selectedAttachmentName"
                  class="mt-2 text-sm text-center text-gray-600"
                >
                  Selected File: {{ selectedAttachmentName }}
                </p>
              </div>
              <p v-if="errors.attachment" class="mt-2 text-sm text-red-500">
                {{ errors.attachment }}
              </p>
            </div>

            <!-- File Upload -->
            <div class="mt-8">
              <label
                for="file"
                class="block mb-2 text-sm font-medium text-center text-black"
              >
                Seal & Signature
              </label>
              <div
                class="flex flex-col items-center justify-center p-20 border-2 border-gray-300 border-dashed rounded-md hover:border-gray-400 focus-within:border-blue-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8c8787"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-file-up"
                >
                  <path
                    d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
                  />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  <path d="M12 12v6" />
                  <path d="m15 15-3-3-3 3" />
                </svg>
                <p class="mb-2 text-sm text-center text-gray-500">
                  Choose a file or drag and drop it here PDF file up to 5 MB.
                </p>
                <label
                  for="file"
                  class="px-4 py-2 text-sm font-medium text-white bg-blue-900 rounded-md cursor-pointer hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300"
                >
                  Browse File
                </label>
                <input
                  type="file"
                  id="file"
                  name="file"
                  class="sr-only"
                  @change="handleFileUpload"
                  accept=".pdf,.jpeg,.png,.csv"
                />
                <p
                  v-if="selectedFileName"
                  class="mt-2 text-sm text-center text-gray-600"
                >
                  Selected File: {{ selectedFileName }}
                </p>
              </div>
              <p v-if="errors.file" class="mt-2 text-sm text-red-500">
                {{ errors.file }}
              </p>
            </div>
          </div>
        </form>
      </section>

      <div class="flex justify-end mt-8 space-x-4">
        <button
          class="px-6 py-2 text-white bg-red-600 rounded-md hover:bg-red-700"
          @click="cancelForm"
        >
          Cancel
        </button>
        <button
          class="px-6 py-2 text-white bg-green-600 rounded-md hover:bg-green-700"
          type="submit"
          @click="handleSubmit"
        >
          Apply
        </button>
      </div>
    </main>

    <ModalComponent
      :visible="isModalVisible"
      :title="'Confirm Submission'"
      :message="'Are you sure you want to submit the application?'"
      @close="isModalVisible = false"
      @confirm="submitForm"
    />
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRuntimeConfig, useCookie } from "#app";
import { useRouter } from "vue-router";

const accessTokenCookie = useCookie("access_token");

const formData = reactive({
  region_id: "",
  lgu_name: "",
  lgu_email_address: "",
  contact_number: "",
  address: "",
  document: null,
  attachment: null,
  file: null,
});

const regions = ref({ data: [], error: null });
const lguList = ref({ data: [], error: null });

const errors = reactive({
  region_id: null,
  lgu_name: null,
  lgu_email_address: null,
  contact_number: null,
  address: null,
  document: null,
  attachment: null,
  file: null,
  general: null,
});

const isModalVisible = ref(false);
const selectedDocumentName = ref(null);
const selectedAttachmentName = ref(null);
const selectedFileName = ref(null);
const handleDocumentUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    if (file.size > 10 * 1024 * 1024) {
      errors.document = "File size must be under 10 MB.";
      return;
    }
    formData.document = file;
    selectedDocumentName.value = file.name;
    errors.document = null;
  }
};

const handleAttachmentUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    if (file.size > 10 * 1024 * 1024) {
      errors.attachment = "File size must be under 10 MB.";
      return;
    }
    formData.attachment = file;
    selectedAttachmentName.value = file.name;
    errors.attachment = null;
  }
};

const handleFileUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    if (file.size > 10 * 1024 * 1024) {
      errors.file = "File size must be under 10 MB.";
      return;
    }
    formData.file = file;
    selectedFileName.value = file.name;
    errors.file = null;
  }
};
const config = useRuntimeConfig();
const router = useRouter();

const clearError = (field) => {
  if (errors[field]) {
    errors[field] = null;
  }
};

const fetchRegions = async () => {
  try {
    const response = await fetch(`${config.public.apiBaseUrl}/regions`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    regions.value = data;
  } catch (error) {
    console.error("Error fetching regions:", error);
  }
};

const fetchLGUs = async (regionId) => {
  if (!regionId) {
    lguList.value = [];
    return;
  }

  try {
    const response = await fetch(
      `${config.public.apiBaseUrl}/lgus/${regionId}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("LGUs fetched:", data);

    lguList.value = data;
  } catch (error) {
    console.error("Error fetching LGUs:", error);
  }
};

watch(
  () => formData.region_id,
  (newRegion) => {
    formData.lgu_name = "";
    fetchLGUs(newRegion);
  }
);

// Validation
const validateForm = () => {
  Object.keys(errors).forEach((key) => (errors[key] = null));
  let isValid = true;

  Object.keys(formData).forEach((key) => {
    if (
      !formData[key] &&
      key !== "document" &&
      key !== "attachment" &&
      key !== "file"
    ) {
      errors[key] = `${formatFieldName(key)} is required.`;
      isValid = false;
    }
  });

  if (!formData.document) {
    errors.document = "Document upload is required.";
    isValid = false;
  }
  if (!formData.attachment) {
    errors.attachment = "Attachment upload is required.";
    isValid = false;
  }
  if (!formData.file) {
    errors.file = "File upload is required.";
    isValid = false;
  }

  return isValid;
};

// Form submission
const handleSubmit = async () => {
  if (!validateForm()) {
    const firstErrorField = Object.keys(errors).find((key) => errors[key]);
    if (firstErrorField) {
      document.querySelector(`[name="${firstErrorField}"]`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
    return;
  }

  isModalVisible.value = true;
};

const submitForm = async () => {
  if (validateForm()) {
    const formDataToSubmit = new FormData();
    formDataToSubmit.append("lgu_lists_id", formData.lgu_name);
    formDataToSubmit.append("lgu_email_address", formData.lgu_email_address);
    formDataToSubmit.append("contact_number", formData.contact_number);
    formDataToSubmit.append("address", formData.address);
    formDataToSubmit.append("document", formData.document);
    formDataToSubmit.append("attachment", formData.attachment);
    formDataToSubmit.append("file", formData.file);

    console.log(formDataToSubmit)

    try {
        const response = await $fetch(`${config.public.apiBaseUrl}/application-form`, {
        method: "POST",
        credentials: "include", // Include cookies for authentication
        body: formDataToSubmit,
      });
      console.log("API response:", response);
      router.push("/message");
    } catch (err) {
      console.error("Error while submitting the form:", err);
      if (err.response?.status === 409) {
        errors.lgu_name = "This LGU is already registered.";
      } else {
        errors.general = "An error occurred while submitting the form.";
        router.push("/error");
      }
    }
  }
};

// Utility functions
const cancelForm = () => {
  Object.keys(formData).forEach((key) => (formData[key] = ""));
  Object.keys(errors).forEach((key) => (errors[key] = null));
  selectedDocumentName.value = null;
  selectedAttachmentName.value = null;
  selectedFileName.value = null;
  router.go(-1)
};

const closeModal = () => {
  isModalVisible.value = false;
};

const formatFieldName = (key) =>
  key
    .replace(/_/g, " ")
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase());

onMounted(() => {
  fetchRegions();
});
</script>
