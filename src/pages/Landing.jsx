import React from "react";

const Landing  = () => {

  return(
    <div>

    <section className="px-6 py-20 max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
      <div className="w-full md:w-1/2 text-center md:text-left space-y-6">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">Headline</h1>
        <p className="text-lg sm:text-xl text-slate-600">Sub-Headline comes here.</p>
        <button className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md text-base font-medium transition">
          Get Started — Free &amp; Minimal
        </button>
      </div>
      <div className="w-full md:w-1/2 flex justify-center">
        <div className="flex items-end gap-6 relative">
          <img src="https://placehold.co/280x540" alt="Mobile mockup" className="w-1/2 sm:w-44 rounded-xl shadow-lg" />
          <img src="https://placehold.co/480x300" alt="Desktop mockup" className="w-1/2 sm:w-96 rounded-xl shadow-xl" />
        </div>
      </div>
    </section>

    <hr className="border-slate-200" />

    <section className="px-6 py-16 max-w-7xl mx-auto space-y-12">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-center">How It Works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-4 text-center">
          <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <svg data-lucide="plus-circle" className="w-6 h-6 stroke-1.5"></svg>
          </div>
          <h3 className="text-lg font-medium">Step 1</h3>
          <p className="text-slate-600 text-sm">Benefit of step 1</p>
        </div>
        <div className="space-y-4 text-center">
          <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <svg data-lucide="bell-off" className="w-6 h-6 stroke-1.5"></svg>
          </div>
          <h3 className="text-lg font-medium">Step 2</h3>
          <p className="text-slate-600 text-sm">Benefit of step 2</p>
        </div>
        <div className="space-y-4 text-center">
          <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600">
            <svg data-lucide="message-circle" className="w-6 h-6 stroke-1.5"></svg>
          </div>
          <h3 className="text-lg font-medium">Step 3</h3>
          <p className="text-slate-600 text-sm">Benefit of step 3</p>
        </div>
      </div>
    </section>

    <hr className="border-slate-200" />

    <section id="features" className="px-6 py-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
      <div className="flex flex-col gap-6">
        <div className="flex gap-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-md bg-blue-50 text-blue-600">
            <svg data-lucide="message-circle" className="w-5 h-5 stroke-1.5"></svg>
          </div>
          <div>
            <h4 className="font-medium">Feature 1</h4>
            <p className="text-slate-600 text-sm">Delivered to the app you already check</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-md bg-blue-50 text-blue-600">
            <svg data-lucide="bell-off" className="w-5 h-5 stroke-1.5"></svg>
          </div>
          <div>
            <h4 className="font-medium">Zero Push Notifications</h4>
            <p className="text-slate-600 text-sm">No pings, no interruptions</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-md bg-blue-50 text-blue-600">
            <svg data-lucide="calendar" className="w-5 h-5 stroke-1.5"></svg>
          </div>
          <div>
            <h4 className="font-medium">Recurring or One-Time</h4>
            <p className="text-slate-600 text-sm">Flexible scheduling</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-md bg-blue-50 text-blue-600">
            <svg data-lucide="smartphone" className="w-5 h-5 stroke-1.5"></svg>
          </div>
          <div>
            <h4 className="font-medium">No App Needed</h4>
            <p className="text-slate-600 text-sm">Just a web interface</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-md bg-blue-50 text-blue-600">
            <svg data-lucide="shield-check" className="w-5 h-5 stroke-1.5"></svg>
          </div>
          <div>
            <h4 className="font-medium">Private by Design</h4>
            <p className="text-slate-600 text-sm">Minimal data collection, secure</p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <img src="https://placehold.co/540x340" alt="Feature screenshot" className="w-full rounded-xl shadow-lg" />
      </div>
    </section>

    <hr className="border-slate-200" />

    <section id="pricing" className="px-6 py-16 flex justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm text-center space-y-6">
        <span className="inline-block bg-blue-500/10 text-blue-600 text-xs font-semibold px-2 py-1 rounded-full">50% OFF</span>
        <div className="text-5xl font-semibold text-blue-600">$19</div>
        <h3 className="text-xl font-medium">Starter Plan</h3>
        <ul className="space-y-3 text-left">
          <li className="flex items-start gap-3"><svg data-lucide="check" className="w-5 h-5 stroke-1.5 text-orange-600 mt-0.5"></svg><span>Unlimited access to all tools</span></li>
          <li className="flex items-start gap-3"><svg data-lucide="check" className="w-5 h-5 stroke-1.5 text-orange-600 mt-0.5"></svg><span>Priority customer support</span></li>
          <li className="flex items-start gap-3"><svg data-lucide="check" className="w-5 h-5 stroke-1.5 text-orange-600 mt-0.5"></svg><span>Access to exclusive templates</span></li>
          <li className="flex items-start gap-3"><svg data-lucide="check" className="w-5 h-5 stroke-1.5 text-orange-600 mt-0.5"></svg><span>Cancel anytime</span></li>
        </ul>
        <button className="w-full bg-blue-600  hover:bg-blue-700  text-white py-3 rounded-md font-semibold transition">
          Get Started
        </button>
      </div>
    </section>

    <hr className="border-slate-200" />

    <section id="audience" className="px-6 py-16 max-w-3xl mx-auto space-y-8">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-center">Who Is It For?</h2>
      <ul className="space-y-4 text-left md:text-center">
        <li className="flex items-start gap-3 md:justify-center"><svg data-lucide="check" className="w-5 h-5 stroke-1.5 text-blue-600 mt-0.5"></svg><span>Digital minimalists</span></li>
        <li className="flex items-start gap-3 md:justify-center"><svg data-lucide="check" className="w-5 h-5 stroke-1.5 text-blue-600 mt-0.5"></svg><span>Deep work enthusiasts</span></li>
        <li className="flex items-start gap-3 md:justify-center"><svg data-lucide="check" className="w-5 h-5 stroke-1.5 text-blue-600 mt-0.5"></svg><span>People reducing screen time</span></li>
        <li className="flex items-start gap-3 md:justify-center"><svg data-lucide="check" className="w-5 h-5 stroke-1.5 text-blue-600 mt-0.5"></svg><span>Anyone tired of notification clutter</span></li>
      </ul>
    </section>

    <hr className="border-slate-200" />

    <section className="px-6 py-16 max-w-4xl mx-auto space-y-12">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-center">What Users Say</h2>
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
        <p className="text-lg font-medium leading-relaxed">“I muted all my apps. Remindr lets me remember what matters, without stress.”</p>
        <span className="mt-4 block text-sm text-slate-500">— Mira&nbsp;S.</span>
      </div>
    </section>

    <hr className="border-slate-200" />

    <section className="px-6 py-16 max-w-3xl mx-auto text-center space-y-6">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">A reminder system for people who muted the rest.</h2>
      <button className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md text-base font-medium transition">
        Sign up free. Get reminders on WhatsApp.
      </button>
    </section>

    <footer className="px-6 py-10 border-t border-slate-200 text-center text-sm text-slate-500 space-y-4">
      <div className="space-x-4">
        <a href="#" className="hover:text-slate-700">About</a>
        <span className="text-slate-300">|</span>
        <a href="#" className="hover:text-slate-700">Privacy Policy</a>
        <span className="text-slate-300">|</span>
        <a href="#" className="hover:text-slate-700">Terms of Use</a>
      </div>
      <p>© 2025 Remindr. All rights reserved.</p>
    </footer>

    </div>

  )

}

export default Landing;
