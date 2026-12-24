import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, AlertCircle } from 'lucide-react';
import {
  buildBuyEnquiryMessage,
  buildSellEnquiryMessage,
  getWhatsAppUrl,
  BUSINESS,
} from '../config/business';
import { WhatsAppIcon } from './Icons';

const INITIAL_SELL = {
  name: '',
  mobile: '',
  manufacturer: '',
  model: '',
  year: '',
  expectedPrice: '',
  condition: '',
  details: '',
};

const INITIAL_BUY = {
  name: '',
  mobile: '',
  busType: '',
  budget: '',
  preferredManufacturer: '',
  requirements: '',
};

function Field({
  id,
  label,
  required,
  error,
  children,
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-medium tracking-[0.06em] text-[#F5F3EE]/88"
      >
        {label}
        {required && <span className="ml-1 text-[#D9A441]">*</span>}
      </label>
      {children}
      {error && (
        <p
          role="alert"
          className="inline-flex items-center gap-1.5 text-xs text-rose-400"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

const inputCls = (hasError) =>
  `w-full rounded-xl border bg-[#0B0E13]/90 px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#9CA3AF]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#D9A441]/55 ${
    hasError
      ? 'border-rose-500/70 focus:border-rose-400'
      : 'border-white/12 focus:border-[#D9A441]/70'
  }`;

export default function EnquirySection() {
  const [mode, setMode] = useState('sell');
  const [sellForm, setSellForm] = useState(INITIAL_SELL);
  const [buyForm, setBuyForm] = useState(INITIAL_BUY);
  const [errors, setErrors] = useState({});

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
  };

  const validatePhone = (val) => val.replace(/[^\d]/g, '').length >= 10;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (mode === 'sell') {
      if (!sellForm.name.trim()) nextErrors.name = 'Please enter your name.';
      if (!validatePhone(sellForm.mobile))
        nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
      if (!sellForm.manufacturer.trim())
        nextErrors.manufacturer = 'Please enter the bus manufacturer.';
      if (!sellForm.model.trim())
        nextErrors.model = 'Please enter the bus model.';
      if (!sellForm.year.trim())
        nextErrors.year = 'Please enter the registration year.';
      if (!sellForm.expectedPrice.trim())
        nextErrors.expectedPrice = 'Please enter your expected price.';
      if (!sellForm.condition.trim())
        nextErrors.condition = 'Please select or describe the bus condition.';
    } else {
      if (!buyForm.name.trim()) nextErrors.name = 'Please enter your name.';
      if (!validatePhone(buyForm.mobile))
        nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
      if (!buyForm.busType.trim())
        nextErrors.busType = 'Please select your preferred bus type.';
      if (!buyForm.budget.trim())
        nextErrors.budget = 'Please enter your approximate budget.';
      if (!buyForm.preferredManufacturer.trim())
        nextErrors.preferredManufacturer =
          'Please enter a preferred manufacturer (or "Any").';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message =
      mode === 'sell'
        ? buildSellEnquiryMessage(sellForm)
        : buildBuyEnquiryMessage(buyForm);

    const url = getWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const updateSell = (field) => (e) => {
    setSellForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const updateBuy = (field) => (e) => {
    setBuyForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-[#0B0E13] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
            Direct WhatsApp Enquiry
          </p>
          <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.02] text-[clamp(2rem,4vw,3.3rem)] text-[#F5F3EE]">
            Share Your Details.{' '}
            <span className="text-gold-gradient">Start Directly.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#9CA3AF]">
            Submitting this form does not store anything online — it formats your
            message and opens WhatsApp directly with{' '}
            <span className="text-[#F5F3EE] tabular-nums">
              {BUSINESS.mobileDisplay}
            </span>
            .
          </p>
        </div>

        <div className="glass-panel mt-12 rounded-[28px] p-6 sm:p-10 shadow-[0_32px_90px_rgba(0,0,0,0.6)]">
          {/* Tab Switcher */}
          <div
            className="mx-auto grid max-w-lg grid-cols-2 rounded-full border border-white/10 bg-[#080A0D] p-1.5"
            role="tablist"
            aria-label="Enquiry type"
          >
            {[
              { id: 'sell', label: 'I Want to Sell My Bus' },
              { id: 'buy', label: 'I Want to Buy a Bus' },
            ].map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchMode(tab.id)}
                  className={`relative rounded-full px-3 sm:px-5 py-3 text-[11px] sm:text-xs font-semibold tracking-[0.06em] transition-colors ${
                    active
                      ? 'text-[#080A0D]'
                      : 'text-[#9CA3AF] hover:text-[#F5F3EE]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="enquiryActiveTab"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D9A441]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-9">
            <AnimatePresence mode="wait">
              {mode === 'sell' ? (
                <motion.div
                  key="sell-form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                  <Field id="sell-name" label="Name" required error={errors.name}>
                    <input
                      id="sell-name"
                      type="text"
                      value={sellForm.name}
                      onChange={updateSell('name')}
                      placeholder="Your full name"
                      className={inputCls(errors.name)}
                    />
                  </Field>

                  <Field
                    id="sell-mobile"
                    label="Mobile Number"
                    required
                    error={errors.mobile}
                  >
                    <input
                      id="sell-mobile"
                      type="tel"
                      value={sellForm.mobile}
                      onChange={updateSell('mobile')}
                      placeholder="e.g. 98765 43210"
                      className={inputCls(errors.mobile)}
                    />
                  </Field>

                  <Field
                    id="sell-manufacturer"
                    label="Bus Manufacturer"
                    required
                    error={errors.manufacturer}
                  >
                    <input
                      id="sell-manufacturer"
                      type="text"
                      value={sellForm.manufacturer}
                      onChange={updateSell('manufacturer')}
                      placeholder="e.g. Ashok Leyland, Tata, BharatBenz"
                      className={inputCls(errors.manufacturer)}
                    />
                  </Field>

                  <Field
                    id="sell-model"
                    label="Bus Model"
                    required
                    error={errors.model}
                  >
                    <input
                      id="sell-model"
                      type="text"
                      value={sellForm.model}
                      onChange={updateSell('model')}
                      placeholder="e.g. Viking, 1618, etc."
                      className={inputCls(errors.model)}
                    />
                  </Field>

                  <Field
                    id="sell-year"
                    label="Registration Year"
                    required
                    error={errors.year}
                  >
                    <input
                      id="sell-year"
                      type="text"
                      inputMode="numeric"
                      value={sellForm.year}
                      onChange={updateSell('year')}
                      placeholder="e.g. 2019"
                      className={inputCls(errors.year)}
                    />
                  </Field>

                  <Field
                    id="sell-price"
                    label="Expected Price"
                    required
                    error={errors.expectedPrice}
                  >
                    <input
                      id="sell-price"
                      type="text"
                      value={sellForm.expectedPrice}
                      onChange={updateSell('expectedPrice')}
                      placeholder="e.g. ₹14,50,000"
                      className={inputCls(errors.expectedPrice)}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <Field
                      id="sell-condition"
                      label="Bus Condition"
                      required
                      error={errors.condition}
                    >
                      <select
                        id="sell-condition"
                        value={sellForm.condition}
                        onChange={updateSell('condition')}
                        className={inputCls(errors.condition)}
                      >
                        <option value="" className="bg-[#0B0E13]">
                          Select current condition
                        </option>
                        <option value="Excellent — Ready to Run" className="bg-[#0B0E13]">
                          Excellent — Ready to Run
                        </option>
                        <option value="Good — Minor Service Needed" className="bg-[#0B0E13]">
                          Good — Minor Service Needed
                        </option>
                        <option value="Average — Operational" className="bg-[#0B0E13]">
                          Average — Operational
                        </option>
                        <option value="Needs Repair / Refurbishment" className="bg-[#0B0E13]">
                          Needs Repair / Refurbishment
                        </option>
                      </select>
                    </Field>
                  </div>

                  <div className="sm:col-span-2">
                    <Field id="sell-details" label="Additional Details">
                      <textarea
                        id="sell-details"
                        rows={3}
                        value={sellForm.details}
                        onChange={updateSell('details')}
                        placeholder="Seating layout, AC/Non-AC, body builder, permit details, or location..."
                        className={inputCls(false)}
                      />
                    </Field>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="buy-form"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                >
                  <Field id="buy-name" label="Name" required error={errors.name}>
                    <input
                      id="buy-name"
                      type="text"
                      value={buyForm.name}
                      onChange={updateBuy('name')}
                      placeholder="Your full name"
                      className={inputCls(errors.name)}
                    />
                  </Field>

                  <Field
                    id="buy-mobile"
                    label="Mobile Number"
                    required
                    error={errors.mobile}
                  >
                    <input
                      id="buy-mobile"
                      type="tel"
                      value={buyForm.mobile}
                      onChange={updateBuy('mobile')}
                      placeholder="e.g. 98765 43210"
                      className={inputCls(errors.mobile)}
                    />
                  </Field>

                  <Field
                    id="buy-type"
                    label="Preferred Bus Type"
                    required
                    error={errors.busType}
                  >
                    <select
                      id="buy-type"
                      value={buyForm.busType}
                      onChange={updateBuy('busType')}
                      className={inputCls(errors.busType)}
                    >
                      <option value="" className="bg-[#0B0E13]">
                        Select bus category
                      </option>
                      <option value="AC Air Bus / Tourist Coach" className="bg-[#0B0E13]">
                        AC Air Bus / Tourist Coach
                      </option>
                      <option value="Non-AC Air Bus" className="bg-[#0B0E13]">
                        Non-AC Air Bus
                      </option>
                      <option value="Route / Stage Carriage Bus" className="bg-[#0B0E13]">
                        Route / Stage Carriage Bus
                      </option>
                      <option value="School / Staff / College Bus" className="bg-[#0B0E13]">
                        School / Staff / College Bus
                      </option>
                      <option value="Sleeper Coach" className="bg-[#0B0E13]">
                        Sleeper Coach
                      </option>
                      <option value="Open to Suitable Options" className="bg-[#0B0E13]">
                        Open to Suitable Options
                      </option>
                    </select>
                  </Field>

                  <Field
                    id="buy-budget"
                    label="Budget"
                    required
                    error={errors.budget}
                  >
                    <input
                      id="buy-budget"
                      type="text"
                      value={buyForm.budget}
                      onChange={updateBuy('budget')}
                      placeholder="e.g. ₹10 Lakh – ₹18 Lakh"
                      className={inputCls(errors.budget)}
                    />
                  </Field>

                  <div className="sm:col-span-2">
                    <Field
                      id="buy-manufacturer"
                      label="Preferred Manufacturer"
                      required
                      error={errors.preferredManufacturer}
                    >
                      <input
                        id="buy-manufacturer"
                        type="text"
                        value={buyForm.preferredManufacturer}
                        onChange={updateBuy('preferredManufacturer')}
                        placeholder="e.g. Ashok Leyland, Tata, BharatBenz, or Any"
                        className={inputCls(errors.preferredManufacturer)}
                      />
                    </Field>
                  </div>

                  <div className="sm:col-span-2">
                    <Field id="buy-requirements" label="Additional Requirements">
                      <textarea
                        id="buy-requirements"
                        rows={3}
                        value={buyForm.requirements}
                        onChange={updateBuy('requirements')}
                        placeholder="Preferred year range, seating capacity, route use, or timeline..."
                        className={inputCls(false)}
                      />
                    </Field>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-7 sm:flex-row">
              <p className="text-xs text-[#9CA3AF] text-center sm:text-left">
                Clicking the button below opens WhatsApp with your message
                pre-filled for you to review and send.
              </p>
              <button
                type="submit"
                className="inline-flex w-full sm:w-auto shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#D9A441] px-8 py-4 text-xs font-bold tracking-[0.14em] uppercase text-[#080A0D] transition-all duration-300 hover:bg-[#E8BC66] hover:shadow-[0_12px_36px_rgba(217,164,65,0.35)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send via WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
