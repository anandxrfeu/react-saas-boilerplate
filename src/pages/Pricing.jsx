import React from "react"
import {useSearchParams} from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import api from "../api/axios"

const Pricing  = () => {

  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [showCanceled, setShowCanceled] = React.useState(false);

  React.useEffect(() => {
    if (searchParams.get("canceled") === "1") {
      setShowCanceled(true);
      const timer = setTimeout(() => setShowCanceled(false), 1000); // 1s
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  async function handleClick() {
    try {
      const { data } = await api.post("/billing/create-checkout-session", {
        lookup_key: `${import.meta.env.STRIPE_PLAN_LOOKUP_KEY}`,
        productId: `${import.meta.env.STRIPE_PLAN_PRODUCT_ID}`,
      });

      if (data.portalUrl) {
        window.location.assign(data.portalUrl); // already subscribed → Portal
      } else if (data.url) {
        window.location.assign(data.url); // new checkout
      }
    } catch (err) {
      console.log("err> ", err);
    }
  }

  return(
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
        <button className="w-full bg-blue-600  hover:bg-blue-700  text-white py-3 rounded-md font-semibold transition" onClick={handleClick}>
          Get Started
        </button>
        {showCanceled && <p style={{ color: "red" }}>Payment was canceled. Try anytime!</p>}

      </div>
    </section>
  )

}

export default Pricing;
