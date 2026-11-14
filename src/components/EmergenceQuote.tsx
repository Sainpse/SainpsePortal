import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, BarChart3, BrainCircuit, Check, Code2, ExternalLink,
  Pencil, Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  buildWhatsAppUrl, EMPTY_QUOTE_DRAFT, getOptionLabel, getService,
  isValidWhatsAppNumber, QuoteDraft, servicePillars, stageOptions, timingOptions,
  type ServiceId,
} from '../types/emergence';

const serviceIcons = {
  development: Code2,
  consulting: BrainCircuit,
  'data-science': BarChart3,
};

const stepLabels = ['Service', 'Solution', 'Priorities', 'Project', 'Review'];

export function EmergenceQuote() {
  const [draft, setDraft] = useState<QuoteDraft>(EMPTY_QUOTE_DRAFT);
  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();
  const rawEnvNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
  const whatsappNumber =
    rawEnvNumber !== undefined && String(rawEnvNumber).trim() !== ''
      ? String(rawEnvNumber)
      : '27749442626';
  const whatsappReady = isValidWhatsAppNumber(whatsappNumber);
  const selectedService = useMemo(() => getService(draft.service), [draft.service]);
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(whatsappNumber, draft), [draft, whatsappNumber]);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const update = <K extends keyof QuoteDraft>(key: K, value: QuoteDraft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }));
    setError('');
  };

  const chooseService = (service: ServiceId) => {
    setDraft((current) => ({ ...current, service, solution: '', outcomes: [] }));
    setError('');
  };

  const toggleOutcome = (outcome: string) => {
    update('outcomes', draft.outcomes.includes(outcome)
      ? draft.outcomes.filter((item) => item !== outcome)
      : [...draft.outcomes, outcome]);
  };

  const validateStep = () => {
    if (step === 1 && !draft.service) return 'Choose the service that best fits the work.';
    if (step === 2 && !draft.solution) return 'Choose the solution you want to explore.';
    if (step === 3 && draft.outcomes.length === 0) return 'Select at least one priority.';
    if (step === 4) {
      if (!draft.name.trim() || !draft.company.trim()) return 'Add your name and company.';
      if (!draft.stage || !draft.timing) return 'Choose the project stage and preferred timing.';
    }
    return '';
  };

  const next = () => {
    const validationError = validateStep();
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setStep((current) => Math.min(5, current + 1));
  };

  const goBack = () => {
    setError('');
    setStep((current) => Math.max(1, current - 1));
  };

  const openWhatsApp = () => {
    if (!whatsappUrl) return;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const stepHeading = step === 1 ? 'What should we accelerate?'
    : step === 2 ? `Choose a ${selectedService?.label.toLowerCase()} path`
      : step === 3 ? (selectedService?.id === 'consulting' ? 'What is slowing the business down?' : 'What outcome matters most?')
        : step === 4 ? 'Tell us enough to make the first conversation useful'
          : 'Review your project signal';

  return (
    <div className="emergence-quote" data-testid="emergence-quote">
      <div className="quote-progress" aria-label={`Quote step ${step} of 5`}>
        <div className="quote-progress__meta">
          <span>Step {step} of 5</span><strong>{stepLabels[step - 1]}</strong><b>{step * 20}%</b>
        </div>
        <div className="quote-progress__track" aria-hidden="true"><span style={{ transform: `scaleX(${step / 5})` }} /></div>
      </div>

      <motion.div
          key={step}
          className="quote-step"
          initial={reduceMotion ? false : { opacity: 0, x: 26, clipPath: 'inset(0 0 8% 0)' }}
          animate={{ opacity: 1, x: 0, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: .42, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="quote-step__heading">
            <span><Sparkles /> Guided project brief</span>
            <h3 ref={headingRef} tabIndex={-1}>{stepHeading}</h3>
            <p>{step === 5 ? 'Nothing is sent automatically. You stay in control before WhatsApp opens.' : 'Select the option that is closest. We can refine the details together.'}</p>
          </div>

          {error ? <div className="quote-error" role="alert">{error}</div> : null}

          {step === 1 ? (
            <fieldset className="quote-grid quote-grid--three">
              <legend className="sr-only">Choose a service</legend>
              {servicePillars.map((service) => {
                const Icon = serviceIcons[service.id];
                const selected = draft.service === service.id;
                return (
                  <button key={service.id} type="button" className={`quote-choice quote-choice--service ${selected ? 'is-selected' : ''}`} aria-pressed={selected} onClick={() => chooseService(service.id)}>
                    <span className="quote-choice__icon"><Icon /></span>
                    <small>{service.eyebrow}</small><strong>{service.label}</strong><p>{service.description}</p>
                    <i>{selected ? <Check /> : <ArrowRight />}</i>
                  </button>
                );
              })}
            </fieldset>
          ) : null}

          {step === 2 ? (
            <fieldset className="quote-grid">
              <legend className="sr-only">Choose a solution</legend>
              {selectedService?.solutions.map((solution) => {
                const selected = draft.solution === solution.id;
                return (
                  <button key={solution.id} type="button" className={`quote-choice ${selected ? 'is-selected' : ''}`} aria-pressed={selected} onClick={() => update('solution', solution.id)}>
                    <small>{selectedService.label}</small><strong>{solution.label}</strong><p>{solution.description}</p><i>{selected ? <Check /> : <ArrowRight />}</i>
                  </button>
                );
              })}
            </fieldset>
          ) : null}

          {step === 3 ? (
            <fieldset className="quote-grid quote-grid--compact">
              <legend className="sr-only">Select priorities</legend>
              {selectedService?.outcomes.map((outcome) => {
                const selected = draft.outcomes.includes(outcome.id);
                return (
                  <button key={outcome.id} type="button" className={`quote-choice quote-choice--compact ${selected ? 'is-selected' : ''}`} aria-pressed={selected} onClick={() => toggleOutcome(outcome.id)}>
                    <strong>{outcome.label}</strong><i>{selected ? <Check /> : null}</i>
                  </button>
                );
              })}
              <div className="quote-selection-count" aria-live="polite"><span>Selected priorities</span><strong>{draft.outcomes.length}</strong></div>
            </fieldset>
          ) : null}

          {step === 4 ? (
            <div className="quote-form-grid">
              <label><span>Your name *</span><input value={draft.name} onChange={(event) => update('name', event.target.value)} autoComplete="name" /></label>
              <label><span>Company *</span><input value={draft.company} onChange={(event) => update('company', event.target.value)} autoComplete="organization" /></label>
              <label><span>Website <small>Optional</small></span><input type="url" value={draft.website} onChange={(event) => update('website', event.target.value)} placeholder="https://" autoComplete="url" /></label>
              <label><span>Project stage *</span><select value={draft.stage} onChange={(event) => update('stage', event.target.value)}><option value="">Choose a stage</option>{stageOptions.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
              <label><span>Preferred timing *</span><select value={draft.timing} onChange={(event) => update('timing', event.target.value)}><option value="">Choose timing</option>{timingOptions.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
              <label className="quote-form-grid__wide"><span>Useful context <small>Optional</small></span><textarea value={draft.context} onChange={(event) => update('context', event.target.value)} rows={5} placeholder="What exists today, what is changing, and what would make this project successful?" /></label>
            </div>
          ) : null}

          {step === 5 && selectedService ? (
            <div className="quote-review">
              <ReviewBlock label="Service" value={selectedService.label} onEdit={() => setStep(1)} />
              <ReviewBlock label="Solution" value={getOptionLabel(selectedService.solutions, draft.solution)} onEdit={() => setStep(2)} />
              <ReviewBlock label={selectedService.id === 'consulting' ? 'Challenges' : 'Goals'} value={draft.outcomes.map((item) => getOptionLabel(selectedService.outcomes, item)).join(', ')} onEdit={() => setStep(3)} />
              <ReviewBlock label="Project" value={`${getOptionLabel(stageOptions, draft.stage)} · ${getOptionLabel(timingOptions, draft.timing)}`} onEdit={() => setStep(4)} />
              <ReviewBlock label="Contact" value={`${draft.name} · ${draft.company}${draft.website ? ` · ${draft.website}` : ''}`} onEdit={() => setStep(4)} />
              {draft.context ? <ReviewBlock label="Context" value={draft.context} onEdit={() => setStep(4)} /> : null}
              {!whatsappReady ? <div className="quote-error" role="alert">WhatsApp is not configured. Add a valid South African number to VITE_WHATSAPP_NUMBER.</div> : null}
              <div className="quote-privacy"><Check /><span>Your details stay in this browser until you choose to open WhatsApp.</span></div>
            </div>
          ) : null}

          <div className="quote-actions">
            {step > 1 ? <button type="button" className="emergence-button emergence-button--ghost" onClick={goBack}><ArrowLeft /> Back</button> : <span />}
            {step < 5 ? <button type="button" className="emergence-button" onClick={next}>Continue <ArrowRight /></button>
              : <button type="button" className="emergence-button emergence-button--whatsapp" disabled={!whatsappReady} onClick={openWhatsApp}>Continue to WhatsApp <ExternalLink /></button>}
          </div>
      </motion.div>
    </div>
  );
}

function ReviewBlock({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <div className="quote-review__row">
      <div><span>{label}</span><strong>{value}</strong></div>
      <button type="button" onClick={onEdit} aria-label={`Edit ${label}`}><Pencil /> Edit</button>
    </div>
  );
}
