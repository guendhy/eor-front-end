<template>
    <div class="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-purple-50 overflow-hidden">
        <div class="container mx-auto px-4 py-20">
            <div class="max-w-2xl mx-auto">
            <div class="bg-white rounded-2xl shadow-xl p-12 text-center">
            <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <i class="ri-check-line text-4xl text-green-600"></i>
            </div>
            <h1 class="text-3xl font-bold text-gray-900 mb-4">Application Submitted Successfully!</h1>
            <p class="text-lg text-gray-600 mb-8">Your eOR system application has been received and is now being processed by our team.</p>
            <!-- <div class="bg-gradient-to-r from-yellow-50 to-purple-50 rounded-xl p-6 mb-8">
                <p class="text-sm font-medium text-gray-700 mb-2">Application Reference ID:</p>
                <p class="text-2xl font-bold text-purple-600">BLGF-1761750759471-O2NY84</p>
            </div> -->
            <div class="text-left bg-gray-50 rounded-xl p-6 mb-8">
                <h3 class="font-semibold text-gray-900 mb-4">What happens next?</h3>
                <div class="space-y-3">
                    <div class="flex items-start space-x-3">
                        <div class="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span class="text-white text-xs font-bold">1</span>
                        </div>
                        <div>
                            <p class="font-medium text-gray-900">Document Review</p>
                            <p class="text-sm text-gray-600">Our team will review your submitted documents (2-3 business days)</p>
                        </div>
                    </div>
                    <div class="flex items-start space-x-3">
                        <div class="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span class="text-white text-xs font-bold">2</span>
                        </div>
                        <div>
                            <p class="font-medium text-gray-900">Technical Assessment</p>
                            <p class="text-sm text-gray-600">Site survey and system requirements evaluation</p>
                        </div>
                    </div>
                    <div class="flex items-start space-x-3">
                        <div class="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span class="text-white text-xs font-bold">3</span>
                        </div>
                        <div>
                            <p class="font-medium text-gray-900">Implementation</p>
                            <p class="text-sm text-gray-600">System setup, training, and go-live support</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="flex flex-col sm:flex-row gap-4">
                <nuxt-link to="apply" type="button" class="rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer px-6 py-3 bg-purple-100 text-purple-800 hover:bg-purple-200 disabled:bg-purple-50 flex-1">
                    <i class="ri-add-line mr-2"></i>Submit Another Application
                </nuxt-link>
                    <a class="flex-1" href="/" data-discover="true">
                        <button type="button" class="rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer px-6 py-3 bg-yellow-500 text-white hover:bg-yellow-600 disabled:bg-yellow-300 w-full">
                            <i class="ri-home-line mr-2"></i>Return to Homepage
                        </button>
                    </a>
                </div>
            </div>
            </div>
        </div>
    </div>
</template>