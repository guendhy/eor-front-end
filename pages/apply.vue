<template>
  <div class="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-purple-50 overflow-hidden">
    <!-- <HeaderComponent /> -->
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
      <div class="container mx-auto px-4 py-12">
        <div class="text-center mb-12">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">Apply for eOR System</h1>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">Join 150+ Local Government Units using our Electronic Official Receipt system. Complete the application process in two simple steps.</p>
        </div><div class="max-w-2xl mx-auto mb-12">
          <div class="flex items-center justify-center space-x-8">
            <div class="flex items-center">
              <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold bg-yellow-500 text-white">1</div>
              <span class="ml-3 font-medium text-yellow-600">Basic Information</span>
            </div>
            <div class="w-16 h-1" :class="step === 2 ? 'bg-yellow-500' : 'bg-gray-200'"></div>
            <div class="flex items-center">
              <div class="w-10 h-10 rounded-full flex items-center justify-center font-bold text-gray-500" :class="step === 2 ? 'text-white bg-yellow-500' : 'text-gray-500 bg-gray-200'">2</div>
              <span class="ml-3 font-medium" :class="step === 2 ? 'text-yellow-500' : 'text-gray-500'">Document Upload</span>
            </div>
          </div>
        </div>
        <div class="max-w-4xl mx-auto" v-if="step === 1">
          <form class="space-y-8" @submit.prevent="onSubmit">
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="p-8">
              <div class="mb-8">
                <h2 class="text-2xl font-bold text-gray-900 mb-2">Basic Information</h2>
                <p class="text-gray-600">Please provide your LGU details and contact information.</p>
              </div>
              <div class="flex" v-if="errors.message">
                <div class="text-2xl text-center bg-red-400 text-white font-bold p-2 w-full rounded-md">
                  <i class="ri-error-warning-line"></i>
                  {{ errors.message }}
                </div>
              </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Region <span class="text-red-500">*</span></label>
                    <select name="region" v-model="formData.region_id" class="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-colors" :class="errors.region ? 'border-red-500' : 'border-gray-300'">
                      <option value="">Select a Region</option>
                      <option value="ncr">National Capital Region (NCR)</option>
                      <option value="car">Cordillera Administrative Region (CAR)</option>
                      <option value="Region 1">Region I - Ilocos Region</option>
                      <option value="Region 2">Region II - Cagayan Valley</option>
                      <option value="Region 3">Region III - Central Luzon</option>
                      <option value="Region 4a">Region IV-A - CALABARZON</option>
                      <option value="Region 4b">Region IV-B - MIMAROPA</option>
                      <option value="Region 5">Region V - Bicol Region</option>
                      <option value="Region 6">Region VI - Western Visayas</option>
                      <option value="Region 7">Region VII - Central Visayas</option>
                      <option value="Region 8">Region VIII - Eastern Visayas</option>
                      <option value="Region 9">Region IX - Zamboanga Peninsula</option>
                      <option value="Region 10">Region X - Northern Mindanao</option>
                      <option value="Region 11">Region XI - Davao Region</option>
                      <option value="Region 12">Region XII - SOCCSKSARGEN</option>
                      <option value="Region 13">Region XIII - Caraga</option>
                      <!-- <option value="barmm">Bangsamoro Autonomous Region in Muslim Mindanao (BARMM)</option> -->
                    </select>
                    <p class="text-red-500 mt-2 text-sm">{{ errors.region_id }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Local Government Unit <span class="text-red-500">*</span></label>
                    <select
                      v-model="formData.lgu_name"
                      id="lgu"
                      name="lgu"
                      class="w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-colors"
                      :class="errors.lgu_name ? 'border-red-500' : 'border-gray-300'"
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
                    <p class="text-red-500 mt-2 text-sm">{{ errors.lgu_name }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Email Address <span class="text-red-500">*</span></label>
                    <input
                      type="email"
                      v-model="formData.lgu_email_address"
                      id="lgu_email_address"
                      name="lgu_email_address"
                      ref="lgu_email_address"
                      placeholder="Enter Email Address"
                      class="block w-full h-12 pl-3 mt-1 border rounded-md focus:ring-yellow-500 focus:border-gray-400"
                      :class="
                        errors.lgu_email_address
                          ? 'border-red-500'
                          : 'border-gray-300'
                      "
                    />
                    <p class="text-red-500 mt-2 text-sm">{{ errors.lgu_email_address }}</p>
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Contact Number <span class="text-red-500">*</span></label>
                    <input
                      type="text"
                      v-model="formData.contact_number"
                      id="contact_number"
                      name="contact_number"
                      ref="contact_number"
                      placeholder="Enter Contact Number"
                      class="block w-full h-12 pl-3 mt-1 border rounded-md focus:ring-blue-100 focus:border-gray-400"
                      :class="
                        errors.contact_number ? 'border-red-500' : 'border-gray-300'
                      "
                    />
                    <p class="text-red-500 mt-2 text-sm">{{ errors.contact_number }}</p>
                  </div>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Complete Address <span class="text-red-500">*</span></label>
                  <textarea
                    v-model="formData.address"
                    id="address"
                    name="address"
                    ref="address"
                    class="block w-full h-10 h-20 pl-3 mt-1 border rounded-md focus:ring-blue-100 focus:border-gray-400"
                    :class="errors.address ? 'border-red-500' : 'border-gray-300'"
                  ></textarea>
                  <p class="text-red-500 mt-2 text-sm">{{ errors.address }}</p>
                </div>
                <div class="flex justify-end pt-6">
                  <button type="submit" class="rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer px-8 py-4 text-lg bg-yellow-500 text-white hover:bg-yellow-600 disabled:bg-yellow-300 ">Continue to Documents<i class="ri-arrow-right-line ml-2"></i></button>
                </div>
            </div>
          </div>
          </form>
        </div>
        <div class="max-w-4xl mx-auto" v-else>
          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="p-8">
              <div class="mb-8">
                <h2 class="text-2xl font-bold text-gray-900 mb-2">Document Upload</h2>
                <p class="text-gray-600">Please upload the required documents to complete your application.</p>
              </div>
                <form class="space-y-8" @submit.prevent="preSubmitFinal">
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div>
                  <label class="block text-sm font-medium text-gray-700 mb-4 text-center">BLGF Certification of Compliance
                    <span class="text-red-500">*</span>
                  </label>
                  <div class="border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer hover:border-yellow-400 hover:bg-yellow-50"
                  :class="errors.document ? 'border-red-500' : 'border-gray-300'">
                    <div class="w-16 h-16 mx-auto mb-4"><i class="ri-file-upload-line text-5xl text-gray-400"></i></div>
                    <p class="text-sm text-gray-600 mb-4">Choose a PDF file or drag and drop it here</p>
                    <p class="text-xs text-gray-500 mb-4">Maximum file size: 5 MB</p>
                    <input accept=".pdf" @change="handleDocumentUpload" class="hidden" id="certification_file" type="file">
                    <label for="certification_file" class="inline-flex items-center px-6 py-3 bg-yellow-500 text-white rounded-lg cursor-pointer hover:bg-yellow-600 transition-colors whitespace-nowrap">
                      <i class="ri-folder-open-line mr-2"></i>Browse File
                    </label>
                    <p
                      v-if="selectedDocumentName"
                      class="mt-2 text-sm text-cente text-green-600 font-medium"
                    >
                      <i class="ri-check-line mr-1"></i>
                      {{ selectedDocumentName }}
                    </p>
                    </div>
                    <p class="mt-2 text-sm text-red-500">
                      {{ errors.document }}
                    </p>
                  </div>
                  <div>
                      <label class="block text-sm font-medium text-gray-700 mb-4 text-center">Sworn Statement of the Treasurer <span class="text-red-500">*</span>
                      </label>
                      <div class="border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer hover:border-purple-400 hover:bg-purple-50"
                      :class="errors.attachment ? 'border-red-500' : 'border-gray-300'">
                        <div class="w-16 h-16 mx-auto mb-4"><i class="ri-file-upload-line text-5xl text-gray-400"></i></div>
                        <p class="text-sm text-gray-600 mb-4">Choose a PDF file or drag and drop it here</p>
                        <p class="text-xs text-gray-500 mb-4">Maximum file size: 5 MB</p>
                        <input accept=".pdf" @change="handleAttachmentUpload" class="hidden" id="statement_file" type="file">
                        <label for="statement_file" class="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg cursor-pointer hover:bg-purple-700 transition-colors whitespace-nowrap">
                          <i class="ri-folder-open-line mr-2"></i>Browse File</label>
                          <p
                            v-if="selectedAttachmentName"
                            class="mt-2 text-sm text-cente text-green-600 font-medium"
                          >
                            <i class="ri-check-line mr-1"></i>
                            {{ selectedAttachmentName }}
                          </p>
                        </div>
                        <p class="mt-2 text-sm text-red-500">
                          {{ errors.attachment }}
                        </p>
                      </div>
                      <div>
                        <label class="block text-sm font-medium text-gray-700 mb-4 text-center">Seal &amp; Signature <span class="text-red-500">*</span></label>
                        <div class="border-2 border-dashed rounded-xl p-8 text-center transition-colors cursor-pointer hover:border-yellow-400 hover:bg-yellow-50"
                        :class="errors.file ? 'border-red-500' : 'border-gray-300'">
                          <div class="w-16 h-16 mx-auto mb-4"><i class="ri-file-upload-line text-5xl text-gray-400"></i></div>
                          <p class="text-sm text-gray-600 mb-4">Choose a PDF file or drag and drop it here</p>
                          <p class="text-xs text-gray-500 mb-4">Maximum file size: 5 MB</p>
                          <input accept=".pdf" @change="handleFileUpload" class="hidden" id="signature_file" type="file">
                          <label for="signature_file" class="inline-flex items-center px-6 py-3 bg-yellow-500 text-white rounded-lg cursor-pointer hover:bg-yellow-600 transition-colors whitespace-nowrap"><i class="ri-folder-open-line mr-2"></i>Browse File</label>
                          <p
                            v-if="selectedFileName"
                            class="mt-2 text-sm text-cente text-green-600 font-medium"
                          >
                            <i class="ri-check-line mr-1"></i>
                            {{ selectedFileName }}
                          </p>
                        </div>
                        <p class="mt-2 text-sm text-red-500">
                        {{ errors.file }}
                      </p>
                      </div>
                    </div>
                    <div class="flex justify-between pt-8">
                      <button @click="goToStep(1)" type="button" class="rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer px-8 py-4 text-lg bg-purple-100 text-purple-800 hover:bg-purple-200 disabled:bg-purple-50 "><i class="ri-arrow-left-line mr-2"></i>Back to Information</button>
                      <button type="submit" class="rounded-lg font-medium transition-colors whitespace-nowrap px-8 py-4 text-lg bg-yellow-500 text-white hover:bg-yellow-600 disabled:bg-yellow-300" :class="!loading ? 'cursor-pointer' : ' cursor-not-allowed disabled'"><i class="mr-2" :class="loading ? 'ri-loader-line' : 'ri-send-plane-line'"></i>Submit Application</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
      </div>
  </div>
</template>

<script setup lang="ts">
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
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
const errors = ref({})
const loading = ref(false)
const step = ref(1);
const isModalVisible = ref(false);
const selectedDocumentName = ref(null);
const selectedAttachmentName = ref(null);
const selectedFileName = ref(null);


// Define schema using Yup
const schema = yup.object({
  region_id: yup.string().required('Region is required'),
  lgu_name: yup.string().required('Local Government Unit is required'),
  lgu_email_address: yup.string().email('Invalid email').required('Email is required'),
  contact_number: yup
    .string()
    .required('Contact number is required')
    .matches(/^[0-9]{11}$/, 'Must be a valid Mobile Number'),
  address: yup.string().required('Complete address is required'),
})

const stepTwoSchema = yup.object({
  document: yup
    .mixed()
    .required('BLGF Certification of Compliance is required')
    .test('fileType', 'Only PDF files are allowed', value => {
      return value && value.type === 'application/pdf'
    })
    .test('fileSize', 'File size must be less than 5 MB', value => {
      return value && value.size <= 5 * 1024 * 1024
    }),

  file: yup
    .mixed()
    .required('Sworn Statement of the Treasurer is required')
    .test('fileType', 'Only PDF files are allowed', value => {
      return value && value.type === 'application/pdf'
    })
    .test('fileSize', 'File size must be less than 5 MB', value => {
      return value && value.size <= 5 * 1024 * 1024
    }),

  attachment: yup
    .mixed()
    .required('Seal & Signature file is required')
    .test('fileType', 'Only PDF files are allowed', value => {
      return value && value.type === 'application/pdf'
    })
    .test('fileSize', 'File size must be less than 5 MB', value => {
      return value && value.size <= 5 * 1024 * 1024
    }),
})

const router = useRouter();

const onSubmit = async () => {
  try {
    await schema.validate(formData, { abortEarly: false })
    goToStep(2)
  } catch (validationError) {
    // Reset previous errors
    for (const key in errors.value) {
      delete errors.value[key]
    }

    // Set new errors
    validationError.inner.forEach(err => {
      errors.value[err.path] = err.message
    })
  }
}

const preSubmitFinal = async () => {
  try {
    loading.value = true
    await stepTwoSchema.validate(formData, { abortEarly: false })
    await submitForm()
  } catch (validationError) {
    // Reset previous errors
    for (const key in errors.value) {
      delete errors.value[key]
    }

    // Set new errors
    validationError.inner.forEach(err => {
      errors.value[err.path] = err.message
    })
  } finally {
    loading.value = false
  }
}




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
    try {
        const response = await $fetch(`${config.public.apiBaseUrl}/application-form`, {
        method: "POST",
        credentials: "include", // Include cookies for authentication
        body: formDataToSubmit,
      });
      console.log("API response:", response);
      router.push('submitted');
    } catch (err) {
      console.error("Error while submitting the form:", err);
      if (err.response?.status === 409) {
        errors.message = 'The Selected LGU is already registered!. Please Try Again';
        goToStep(1)
      } else {
        errors.general = "An error occurred while submitting the form.";
        router.push('error');
      }
    } finally {
      loading.value = false
    }
  }
}

const config = useRuntimeConfig();

const goToStep = (num) => {
  step.value = num
}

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
    lguList.value = data;
  } catch (error) {
    console.error("Error fetching LGUs:", error);
  }
};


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


watch(
  () => formData.region_id,
  (newRegion) => {
    formData.lgu_name = "";
    fetchLGUs(newRegion);
  }
);

onMounted(() => {
  fetchRegions();
});
</script>
