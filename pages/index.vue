<template>
  <div class="min-h-screen flex flex-col">
    <nav class="bg-white shadow-sm border-b border-gray-200"><div class="container mx-auto px-4 py-4"><div class="flex items-center justify-between"><div class="flex items-center space-x-4"><img alt="Bureau of Local Government Finance" class="h-12 w-12 object-contain" src="/logo.png"><div><h1 class="text-xl font-bold text-gray-900">BLGF eOR System</h1><p class="text-xs text-gray-600">Electronic Official Receipt Platform</p></div></div><nav class="hidden md:flex space-x-8"><a href="#features" class="text-gray-700 hover:text-yellow-600 transition-colors">Features</a><a href="#benefits" class="text-gray-700 hover:text-yellow-600 transition-colors">Benefits</a><nuxt-link href="apply" class="text-gray-700 hover:text-yellow-600 transition-colors">Apply Now</nuxt-link><nuxt-link to="payment" class="text-gray-700 hover:text-yellow-600 transition-colors" data-discover="true">Payment Portal</nuxt-link></nav></div></div></nav>


    <section class="relative bg-gradient-to-br from-yellow-50 via-amber-50 to-purple-50 py-20 overflow-hidden"><div class="absolute inset-0 bg-cover bg-center opacity-10" style="background-image: url('/public/image-banner.png');"></div><div class="container mx-auto px-4 relative z-10"><div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"><div><div class="inline-flex items-center bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-medium mb-6"><i class="ri-government-line mr-2"></i>Bureau of Local Government Finance</div><h1 class="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">Transform Your<span class="text-yellow-600"> LGU</span><br>with Digital<span class="text-purple-600"> eOR System</span></h1><p class="text-xl text-gray-600 mb-8 leading-relaxed">Join 150+ Local Government Units already using our comprehensive Electronic Official Receipt system. Streamline payments, enhance citizen services, and modernize your operations with BLGF's trusted platform.</p><div class="flex flex-col sm:flex-row gap-4"><nuxt-link to="apply" type="button" class="rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer px-8 py-4 text-lg bg-yellow-500 text-white hover:bg-yellow-600 disabled:bg-yellow-300 w-full sm:w-auto"><i class="ri-file-add-line mr-2"></i>Apply for eOR System</nuxt-link>
    </div><div class="flex items-center mt-8 space-x-6"><div class="flex items-center text-sm text-gray-600"><i class="ri-shield-check-line text-green-500 mr-2"></i>BLGF Certified</div><div class="flex items-center text-sm text-gray-600"><i class="ri-time-line text-yellow-500 mr-2"></i>Quick Setup</div><div class="flex items-center text-sm text-gray-600"><i class="ri-customer-service-2-line text-purple-500 mr-2"></i>Full Support</div></div></div><div class="relative"><div class="relative z-10"><img alt="LGU Digital Transformation" class="w-full rounded-2xl shadow-2xl" src="/public/image-banner.png"></div><div class="absolute -top-4 -right-4 w-24 h-24 bg-yellow-200 rounded-full opacity-60"></div><div class="absolute -bottom-6 -left-6 w-32 h-32 bg-purple-200 rounded-full opacity-40"></div></div></div></div></section>

    <section class="py-16 bg-white"><div class="container mx-auto px-4"><div class="grid grid-cols-2 lg:grid-cols-4 gap-8"><div class="text-center"><div class="text-4xl lg:text-5xl font-bold text-yellow-600 mb-2">150+</div><div class="text-gray-600 font-medium">LGUs Served</div></div><div class="text-center"><div class="text-4xl lg:text-5xl font-bold text-yellow-600 mb-2">2M+</div><div class="text-gray-600 font-medium">Receipts Generated</div></div><div class="text-center"><div class="text-4xl lg:text-5xl font-bold text-yellow-600 mb-2">99.9%</div><div class="text-gray-600 font-medium">System Uptime</div></div><div class="text-center"><div class="text-4xl lg:text-5xl font-bold text-yellow-600 mb-2">24/7</div><div class="text-gray-600 font-medium">Support Available</div></div></div></div></section>

    <section id="features" class="py-20 bg-gray-50"><div class="container mx-auto px-4"><div class="text-center mb-16"><h2 class="text-4xl font-bold text-gray-900 mb-4">Complete eOR System Features</h2><p class="text-xl text-gray-600 max-w-3xl mx-auto">Everything your LGU needs to modernize payment processing and citizen services with our comprehensive electronic official receipt platform.</p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"><div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"><div class="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6"><i class="ri-government-line text-2xl text-yellow-600"></i></div><h3 class="text-xl font-semibold text-gray-900 mb-4">Complete LGU Integration</h3><p class="text-gray-600 leading-relaxed">Seamlessly integrate with your existing local government systems and processes for unified operations.</p></div><div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"><div class="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6"><i class="ri-file-text-line text-2xl text-yellow-600"></i></div><h3 class="text-xl font-semibold text-gray-900 mb-4">Electronic Official Receipts</h3><p class="text-gray-600 leading-relaxed">Generate legally compliant electronic receipts instantly with digital signatures and verification.</p></div><div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"><div class="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6"><i class="ri-dashboard-line text-2xl text-yellow-600"></i></div><h3 class="text-xl font-semibold text-gray-900 mb-4">Real-time Monitoring</h3><p class="text-gray-600 leading-relaxed">Track all transactions, payments, and receipts in real-time with comprehensive analytics dashboard.</p></div><div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"><div class="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6"><i class="ri-shield-check-line text-2xl text-yellow-600"></i></div><h3 class="text-xl font-semibold text-gray-900 mb-4">Bank-level Security</h3><p class="text-gray-600 leading-relaxed">Advanced encryption and security protocols ensure all financial data is protected and compliant.</p></div><div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"><div class="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6"><i class="ri-smartphone-line text-2xl text-yellow-600"></i></div><h3 class="text-xl font-semibold text-gray-900 mb-4">Mobile-First Design</h3><p class="text-gray-600 leading-relaxed">Citizens can access services from any device with responsive design and mobile optimization.</p></div><div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow"><div class="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6"><i class="ri-customer-service-2-line text-2xl text-yellow-600"></i></div><h3 class="text-xl font-semibold text-gray-900 mb-4">Dedicated Support</h3><p class="text-gray-600 leading-relaxed">24/7 technical support and training for your LGU staff to ensure smooth operations.</p></div></div></div></section>

    <section id="benefits" class="py-20 bg-white"><div class="container mx-auto px-4"><div class="text-center mb-16"><h2 class="text-4xl font-bold text-gray-900 mb-4">Proven Results for LGUs</h2><p class="text-xl text-gray-600 max-w-3xl mx-auto">See the measurable impact our eOR system has delivered to Local Government Units across the Philippines in improving efficiency and citizen satisfaction.</p></div><div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"><div class="bg-gradient-to-br from-yellow-50 to-purple-50 rounded-xl p-8 border border-yellow-100"><div class="flex items-start space-x-4"><div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0"><i class="ri-time-line text-xl text-white"></i></div><div class="flex-1"><div class="flex items-center justify-between mb-4"><h3 class="text-xl font-semibold text-gray-900">Reduce Processing Time</h3><span class="text-2xl font-bold text-purple-600">80% Faster</span></div><p class="text-gray-600 leading-relaxed">Cut transaction processing time by 80% with automated receipt generation and payment verification.</p></div></div></div><div class="bg-gradient-to-br from-yellow-50 to-purple-50 rounded-xl p-8 border border-yellow-100"><div class="flex items-start space-x-4"><div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0"><i class="ri-money-dollar-circle-line text-xl text-white"></i></div><div class="flex-1"><div class="flex items-center justify-between mb-4"><h3 class="text-xl font-semibold text-gray-900">Increase Revenue Collection</h3><span class="text-2xl font-bold text-purple-600">35% Increase</span></div><p class="text-gray-600 leading-relaxed">Improve collection efficiency and reduce revenue leakage with transparent tracking systems.</p></div></div></div><div class="bg-gradient-to-br from-yellow-50 to-purple-50 rounded-xl p-8 border border-yellow-100"><div class="flex items-start space-x-4"><div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0"><i class="ri-user-heart-line text-xl text-white"></i></div><div class="flex-1"><div class="flex items-center justify-between mb-4"><h3 class="text-xl font-semibold text-gray-900">Enhance Citizen Satisfaction</h3><span class="text-2xl font-bold text-purple-600">95% Satisfaction</span></div><p class="text-gray-600 leading-relaxed">Provide convenient 24/7 online services that citizens can access from anywhere.</p></div></div></div><div class="bg-gradient-to-br from-yellow-50 to-purple-50 rounded-xl p-8 border border-yellow-100"><div class="flex items-start space-x-4"><div class="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0"><i class="ri-leaf-line text-xl text-white"></i></div><div class="flex-1"><div class="flex items-center justify-between mb-4"><h3 class="text-xl font-semibold text-gray-900">Go Paperless</h3><span class="text-2xl font-bold text-purple-600">100% Digital</span></div><p class="text-gray-600 leading-relaxed">Eliminate paper receipts and reduce environmental impact with digital-first approach.</p></div></div></div></div></div></section>

    <section id="apply" class="py-20 bg-gray-50"><div class="container mx-auto px-4"><div class="text-center mb-12"><h2 class="text-4xl font-bold text-gray-900 mb-4">Ready to Modernize Your LGU?</h2><p class="text-xl text-gray-600 max-w-3xl mx-auto">Apply for the BLGF Electronic Official Receipt system and join the digital transformation of local government services. Our team will guide you through the entire process.</p></div><div class="flex justify-center mb-8"><div class="bg-white rounded-lg p-1 shadow-sm"><button class="px-6 py-3 rounded-md font-medium transition-colors whitespace-nowrap bg-yellow-500 text-white">System Overview</button><a href="apply" class="px-6 py-3 rounded-md font-medium transition-colors whitespace-nowrap text-gray-600 hover:text-gray-900">Apply Now</a></div></div><div class="max-w-4xl mx-auto"><div class="bg-white rounded-2xl shadow-xl p-8"><h3 class="text-2xl font-bold text-gray-900 mb-6">Implementation Process</h3><div class="grid grid-cols-1 md:grid-cols-3 gap-8"><div class="text-center"><div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4"><span class="text-2xl font-bold text-yellow-600">1</span></div><h4 class="text-lg font-semibold text-gray-900 mb-2">Application</h4><p class="text-gray-600">Submit your LGU application with required documents and system requirements.</p></div><div class="text-center"><div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4"><span class="text-2xl font-bold text-purple-600">2</span></div><h4 class="text-lg font-semibold text-gray-900 mb-2">Setup &amp; Training</h4><p class="text-gray-600">Our team will configure the system and provide comprehensive staff training.</p></div><div class="text-center"><div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4"><span class="text-2xl font-bold text-yellow-600">3</span></div><h4 class="text-lg font-semibold text-gray-900 mb-2">Go Live</h4><p class="text-gray-600">Launch your electronic receipt system with full support and monitoring.</p></div></div></div></div></div></section>

    <section class="py-20 bg-gradient-to-r from-yellow-500 to-purple-600"><div class="container mx-auto px-4 text-center"><h2 class="text-4xl font-bold text-white mb-6">Join the Digital Government Revolution</h2><p class="text-xl text-yellow-100 mb-8 max-w-2xl mx-auto">Don't let your LGU fall behind. Modernize your payment systems today and provide better services to your citizens with BLGF's trusted eOR platform.</p><div class="flex flex-col sm:flex-row gap-4 justify-center"><a href="apply" type="button" class="rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer px-8 py-4 text-lg bg-purple-100 text-purple-800 hover:bg-purple-200 disabled:bg-purple-50 bg-white text-purple-600 hover:bg-gray-50"><i class="ri-file-add-line mr-2"></i>Start Application</a><button type="button" class="rounded-lg font-medium transition-colors whitespace-nowrap cursor-pointer px-8 py-4 text-lg border-2 border-yellow-500 text-yellow-600 hover:bg-yellow-500 hover:text-white disabled:border-yellow-300 disabled:text-yellow-300 border-white text-white hover:bg-white hover:text-purple-600"><i class="ri-phone-line mr-2"></i>Schedule Consultation</button></div></div></section>
    <!-- <div class="logo-strip-container overflow-hidden relative w-full">
      <div class="flex text-4xl p-6">Our Partner LGU's</div>
      <div class="logo-strip flex space-x-12 animate-scroll">
        <div class="flex space-x-12">
          <img
            src="assets/images/qc-logo.png"
            alt="Quezon City Logo"
            class="logo"
          />
          <img
            src="assets/images/makati-logo.png"
            alt="Makati Logo"
            class="logo"
          />
          <img
            src="assets/images/pq-logo.png"
            alt="Parañaque Logo"
            class="logo"
          />
          <img
            src="assets/images/taguig-logo.png"
            alt="Taguig Logo"
            class="logo"
          />
          <img
            src="assets/images/qc-logo.png"
            alt="Quezon City Logo"
            class="logo"
          />
          <img
            src="assets/images/makati-logo.png"
            alt="Makati Logo"
            class="logo"
          />
          <img
            src="assets/images/pq-logo.png"
            alt="Parañaque Logo"
            class="logo"
          />
          <img
            src="assets/images/taguig-logo.png"
            alt="Taguig Logo"
            class="logo"
          />
        </div>
        <div class="flex space-x-12">
          <img
            src="assets/images/qc-logo.png"
            alt="Quezon City Logo"
            class="logo"
          />
          <img
            src="assets/images/makati-logo.png"
            alt="Makati Logo"
            class="logo"
          />
          <img
            src="assets/images/pq-logo.png"
            alt="Parañaque Logo"
            class="logo"
          />
          <img
            src="assets/images/taguig-logo.png"
            alt="Taguig Logo"
            class="logo"
          />
          <img
            src="assets/images/qc-logo.png"
            alt="Quezon City Logo"
            class="logo"
          />
          <img
            src="assets/images/makati-logo.png"
            alt="Makati Logo"
            class="logo"
          />
          <img
            src="assets/images/pq-logo.png"
            alt="Parañaque Logo"
            class="logo"
          />
          <img
            src="assets/images/taguig-logo.png"
            alt="Taguig Logo"
            class="logo"
          />
        </div>
      </div>
    </div> -->

    <footer class="bg-gray-900 text-white py-16"><div class="container mx-auto px-4"><div class="grid grid-cols-1 md:grid-cols-4 gap-8"><div class="md:col-span-2"><div class="flex items-center space-x-4 mb-6"><img alt="Bureau of Local Government Finance" class="h-12 w-12 object-contain" src="/logo.png"><div><h3 class="text-xl font-bold">BLGF eOR System</h3><p class="text-sm text-gray-400">Electronic Official Receipt Platform</p></div></div><p class="text-gray-400 mb-6 max-w-md">Empowering Local Government Units across the Philippines with modern, secure, and efficient electronic payment and receipt systems under the Bureau of Local Government Finance.</p><div class="flex space-x-4"><div class="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center cursor-pointer hover:bg-yellow-600 transition-colors"><i class="ri-facebook-fill text-lg"></i></div><div class="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center cursor-pointer hover:bg-yellow-600 transition-colors"><i class="ri-twitter-fill text-lg"></i></div><div class="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center cursor-pointer hover:bg-purple-600 transition-colors"><i class="ri-mail-fill text-lg"></i></div></div></div><div><h4 class="text-lg font-semibold mb-4">Quick Links</h4><ul class="space-y-2 text-gray-400"><li><a href="#features" class="hover:text-yellow-400 transition-colors">Features</a></li><li><a href="#benefits" class="hover:text-yellow-400 transition-colors">Benefits</a></li><li><a href="apply" class="hover:text-yellow-400 transition-colors">Apply Now</a></li><li><a class="hover:text-yellow-400 transition-colors" href="/preview/e1437325-6b95-47c8-9f86-7079aca50412/3590276/payment-portal" data-discover="true">Payment Portal</a></li></ul></div><div><h4 class="text-lg font-semibold mb-6">Contact Info</h4><div class="space-y-3"><div class="flex items-center text-gray-400"><i class="ri-phone-line mr-3"></i><span>(02) 8XXX-XXXX</span></div><div class="flex items-center text-gray-400"><i class="ri-mail-line mr-3"></i><span>eor@blgf.gov.ph</span></div><div class="flex items-center text-gray-400"><i class="ri-map-pin-line mr-3"></i><span>Department of Finance Building</span></div><div class="flex items-center text-gray-400"><i class="ri-time-line mr-3"></i><span>24/7 System Support</span></div></div></div></div><div class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"><p class="text-gray-400 text-sm">© 2024 Bureau of Local Government Finance. All rights reserved.</p><div class="flex items-center space-x-6 mt-4 md:mt-0"><a href="#" class="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">Privacy Policy</a><a href="#" class="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">Terms of Service</a><a href="https://readdy.ai/?origin=logo" class="text-gray-400 hover:text-white text-sm transition-colors">Powered by Readdy</a></div></div></div></footer>
  </div>
</template>
