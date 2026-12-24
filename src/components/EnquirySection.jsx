import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  buildBuyEnquiryMessage,
  buildSellEnquiryMessage,
  getWhatsAppUrl,
  BUSINESS,
} from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import TypewriterText from './motion/TypewriterText';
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

function Field({ id, label, required, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-xs font-medium tracking-[0.06em] text-[#F5F3EE]/90"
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
  `w-full min-h-[46px] rounded-xl border bg-[#07090C]/90 px-4 py-3 text-[15px] text-[#F5F3EE] placeholder:text-[#A5A5A5]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#D9A441]/55 ${
    hasError
      ? 'border-rose-500/70 focus:border-rose-400'
      : 'border-white/12 focus:border-[#D9A441]/70'
  }`;

export default function EnquirySection() {
  const { t } = useLanguage();
  const [mode, setMode] = useState('sell');
  const [showOptional, setShowOptional] = useState(false);
  const [sellForm, setSellForm] = useState(INITIAL_SELL);
  const [buyForm, setBuyForm] = useState(INITIAL_BUY);
  const [errors, setErrors] = useState({});

  const switchMode = (next) => {
    setMode(next);
    setShowOptional(false);
    setErrors({});
  };

  const validatePhone = (val) => val.replace(/[^\d]/g, '').length >= 10;

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (mode === 'sell') {
      if (!sellForm.name.trim()) nextErrors.name = t.enquiry.errors.name;
      if (!validatePhone(sellForm.mobile))
        nextErrors.mobile = t.enquiry.errors.mobile;
      if (!sellForm.manufacturer.trim())
        nextErrors.manufacturer = t.enquiry.errors.manufacturer;
      if (!sellForm.expectedPrice.trim())
        nextErrors.expectedPrice = t.enquiry.errors.expectedPrice;
    } else {
      if (!buyForm.name.trim()) nextErrors.name = t.enquiry.errors.name;
      if (!validatePhone(buyForm.mobile))
        nextErrors.mobile = t.enquiry.errors.mobile;
      if (!buyForm.busType.trim())
        nextErrors.busType = t.enquiry.errors.busType;
      if (!buyForm.budget.trim())
        nextErrors.budget = t.enquiry.errors.budget;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload =
      mode === 'sell'
        ? {
            ...sellForm,
            model: sellForm.model || 'Not specified',
            year: sellForm.year || 'Not specified',
            condition: sellForm.condition || 'Not specified',
          }
        : {
            ...buyForm,
            preferredManufacturer: buyForm.preferredManufacturer || 'Any',
          };

    const message =
      mode === 'sell'
        ? buildSellEnquiryMessage(payload)
        : buildBuyEnquiryMessage(payload);

    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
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
      className="relative overflow-x-clip bg-[#101318] py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[920px] px-5 sm:px-8">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.28em] text-[#D9A441] uppercase">
            {t.enquiry.eyebrow}
          </p>
          <h2 className="mt-3 font-display font-bold uppercase tracking-[-0.025em] leading-[1.02] text-[clamp(1.9rem,4vw,3.1rem)] text-[#F5F3EE]">
            {t.enquiry.heading}{' '}
            <span className="text-gold-gradient">{t.enquiry.headingGold}</span>
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[15px] text-[#A5A5A5]">
            <TypewriterText
              mode="scrub"
              text={`${t.enquiry.note} (${BUSINESS.mobileDisplay})`}
              hideCursorOnDone
            />
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-white/10 bg-[#07090C]/70 p-5 sm:p-8 backdrop-blur-md">
          {/* Two-Option Tab Selector */}
          <div
            className="mx-auto grid max-w-md grid-cols-2 rounded-full border border-white/10 bg-[#101318] p-1"
            role="tablist"
            aria-label="Enquiry mode"
          >
            {[
              { id: 'sell', label: t.enquiry.sellTab },
              { id: 'buy', label: t.enquiry.buyTab },
            ].map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => switchMode(tab.id)}
                  className={`relative min-h-[44px] rounded-full px-4 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                    active ? 'text-[#07090C]' : 'text-[#A5A5A5] hover:text-[#F5F3EE]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="quickEnquiryTab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D9A441]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} noValidate className="mt-8">
            <AnimatePresence mode="wait">
              {mode === 'sell' ? (
                <motion.div
                  key="sell-quick"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field id="sell-name" label={t.enquiry.labels.name} required error={errors.name}>
                      <input
                        id="sell-name"
                        type="text"
                        value={sellForm.name}
                        onChange={updateSell('name')}
                        placeholder={t.enquiry.placeholders.name}
                        className={inputCls(errors.name)}
                      />
                    </Field>

                    <Field id="sell-mobile" label={t.enquiry.labels.mobile} required error={errors.mobile}>
                      <input
                        id="sell-mobile"
                        type="tel"
                        value={sellForm.mobile}
                        onChange={updateSell('mobile')}
                        placeholder={t.enquiry.placeholders.mobile}
                        className={inputCls(errors.mobile)}
                      />
                    </Field>

                    <Field
                      id="sell-manufacturer"
                      label={t.enquiry.labels.manufacturer}
                      required
                      error={errors.manufacturer}
                    >
                      <input
                        id="sell-manufacturer"
                        type="text"
                        value={sellForm.manufacturer}
                        onChange={updateSell('manufacturer')}
                        placeholder={t.enquiry.placeholders.manufacturer}
                        className={inputCls(errors.manufacturer)}
                      />
                    </Field>

                    <Field
                      id="sell-price"
                      label={t.enquiry.labels.expectedPrice}
                      required
                      error={errors.expectedPrice}
                    >
                      <input
                        id="sell-price"
                        type="text"
                        value={sellForm.expectedPrice}
                        onChange={updateSell('expectedPrice')}
                        placeholder={t.enquiry.placeholders.expectedPrice}
                        className={inputCls(errors.expectedPrice)}
                      />
                    </Field>
                  </div>

                  {/* Expandable Optional Details */}
                  <div>
                    <button
                      type="button"
                      onClick={() => setShowOptional((p) => !p)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#D9A441] hover:text-[#FFE4A1] transition-colors"
                      aria-expanded={showOptional}
                    >
                      <span>{showOptional ? t.enquiry.hideOptional : t.enquiry.addOptional}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          showOptional ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {showOptional && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field id="sell-model" label={t.enquiry.labels.model}>
                              <input
                                id="sell-model"
                                type="text"
                                value={sellForm.model}
                                onChange={updateSell('model')}
                                placeholder={t.enquiry.placeholders.model}
                                className={inputCls(false)}
                              />
                            </Field>
                            <Field id="sell-year" label={t.enquiry.labels.year}>
                              <input
                                id="sell-year"
                                type="text"
                                inputMode="numeric"
                                value={sellForm.year}
                                onChange={updateSell('year')}
                                placeholder={t.enquiry.placeholders.year}
                                className={inputCls(false)}
                              />
                            </Field>
                            <div className="sm:col-span-2">
                              <Field id="sell-condition" label={t.enquiry.labels.condition}>
                                <select
                                  id="sell-condition"
                                  value={sellForm.condition}
                                  onChange={updateSell('condition')}
                                  className={inputCls(false)}
                                >
                                  <option value="" className="bg-[#07090C]">
                                    {t.enquiry.placeholders.conditionSelect}
                                  </option>
                                  {t.enquiry.conditions.map((c) => (
                                    <option key={c} value={c} className="bg-[#07090C]">
                                      {c}
                                    </option>
                                  ))}
                                </select>
                              </Field>
                            </div>
                            <div className="sm:col-span-2">
                              <Field id="sell-details" label={t.enquiry.labels.details}>
                                <textarea
                                  id="sell-details"
                                  rows={2}
                                  value={sellForm.details}
                                  onChange={updateSell('details')}
                                  placeholder={t.enquiry.placeholders.details}
                                  className={inputCls(false)}
                                />
                              </Field>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="buy-quick"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field id="buy-name" label={t.enquiry.labels.name} required error={errors.name}>
                      <input
                        id="buy-name"
                        type="text"
                        value={buyForm.name}
                        onChange={updateBuy('name')}
                        placeholder={t.enquiry.placeholders.name}
                        className={inputCls(errors.name)}
                      />
                    </Field>

                    <Field id="buy-mobile" label={t.enquiry.labels.mobile} required error={errors.mobile}>
                      <input
                        id="buy-mobile"
                        type="tel"
                        value={buyForm.mobile}
                        onChange={updateBuy('mobile')}
                        placeholder={t.enquiry.placeholders.mobile}
                        className={inputCls(errors.mobile)}
                      />
                    </Field>

                    <Field
                      id="buy-type"
                      label={t.enquiry.labels.busType}
                      required
                      error={errors.busType}
                    >
                      <select
                        id="buy-type"
                        value={buyForm.busType}
                        onChange={updateBuy('busType')}
                        className={inputCls(errors.busType)}
                      >
                        <option value="" className="bg-[#07090C]">
                          {t.enquiry.placeholders.busTypeSelect}
                        </option>
                        {t.enquiry.busTypes.map((bt) => (
                          <option key={bt} value={bt} className="bg-[#07090C]">
                            {bt}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field id="buy-budget" label={t.enquiry.labels.budget} required error={errors.budget}>
                      <input
                        id="buy-budget"
                        type="text"
                        value={buyForm.budget}
                        onChange={updateBuy('budget')}
                        placeholder={t.enquiry.placeholders.budget}
                        className={inputCls(errors.budget)}
                      />
                    </Field>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setShowOptional((p) => !p)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-xs font-medium text-[#D9A441] hover:text-[#FFE4A1] transition-colors"
                      aria-expanded={showOptional}
                    >
                      <span>{showOptional ? t.enquiry.hidePrefs : t.enquiry.addPrefs}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          showOptional ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {showOptional && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 grid grid-cols-1 gap-4">
                            <Field id="buy-manufacturer" label={t.enquiry.labels.preferredManufacturer}>
                              <input
                                id="buy-manufacturer"
                                type="text"
                                value={buyForm.preferredManufacturer}
                                onChange={updateBuy('preferredManufacturer')}
                                placeholder={t.enquiry.placeholders.preferredManufacturer}
                                className={inputCls(false)}
                              />
                            </Field>
                            <Field id="buy-requirements" label={t.enquiry.labels.requirements}>
                              <textarea
                                id="buy-requirements"
                                rows={2}
                                value={buyForm.requirements}
                                onChange={updateBuy('requirements')}
                                placeholder={t.enquiry.placeholders.requirements}
                                className={inputCls(false)}
                              />
                            </Field>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row">
              <p className="text-xs text-[#A5A5A5] text-center sm:text-left">
                {t.enquiry.footerNote}
              </p>
              <button
                type="submit"
                className="inline-flex min-h-[48px] w-full sm:w-auto shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#D9A441] px-8 py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-[#07090C] transition-all duration-300 hover:bg-[#FFE4A1]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t.enquiry.submit}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
