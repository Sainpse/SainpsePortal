import React from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Loader2 } from 'lucide-react';
import { submitWatchlistEntry } from '@/services/watchlistApi';
import type { WatchlistSubmissionSummary } from '@/services/watchlistApi';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const createInitialFormState = () => ({
  fullName: '',
  email: '',
  phone: '',
  website: '',
  jobTitle: '',
  company: '',
  experience: '',
  serviceInterest: '',
  engagementType: '',
  motivation: '',
  goals: '',
  aiExperience: '',
  projects: ''
});

const JoinModal = ({ isOpen, onClose }: JoinModalProps) => {
  const [step, setStep] = React.useState(1);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitSuccess, setSubmitSuccess] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [formData, setFormData] = React.useState(createInitialFormState);
  const [summary, setSummary] = React.useState<WatchlistSubmissionSummary | null>(null);
  const dialogRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLElement | null>(null);

  const fieldClass = 'w-full rounded-md border border-white/10 bg-white/5 px-4 py-3 text-snow placeholder:text-snow/40 focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none transition';
  const requiredFields: Record<number, Array<keyof typeof formData>> = {
    1: ['fullName', 'email'],
    2: ['jobTitle', 'company', 'experience'],
    3: ['serviceInterest', 'engagementType'],
    4: ['motivation', 'aiExperience']
  };

  const validateStep = (currentStep = step) => {
    const fields = requiredFields[currentStep] ?? [];
    const missing = fields.filter((field) => !formData[field]);

    if (missing.length) {
      setFormError('Please complete the highlighted fields before continuing.');
      return false;
    }

    setFormError(null);
    return true;
  };

  React.useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement;
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const frame = requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('input, select, textarea, button')?.focus());
      return () => {
        cancelAnimationFrame(frame);
        document.body.style.overflow = previousOverflow;
        triggerRef.current?.focus();
      };
    }
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isSubmitting) onClose();
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input, select, textarea, a[href]'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  React.useEffect(() => {
    if (!isOpen) {
      setFormData(createInitialFormState());
      setStep(1);
      setFormError(null);
      setSubmitError(null);
      setSubmitSuccess(false);
      setSummary(null);
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Only process submission if we're on the last step
    if (step !== 4) {
      return;
    }

    if (!validateStep(4)) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setFormError(null);
    
    try {
      const result = await submitWatchlistEntry({
        full_name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        website: formData.website,
        job_title: formData.jobTitle,
        company: formData.company,
        experience: formData.experience,
        service_interest: formData.serviceInterest,
        engagement_type: formData.engagementType,
        motivation: formData.motivation,
        goals: formData.goals,
        ai_experience: formData.aiExperience,
        projects: formData.projects,
        metadata: {
          source: 'join-watchlist-modal',
        },
      });
      setSummary(result.summary);
      setSubmitSuccess(true);
      // Close modal after a short delay so users can read the summary message
      setTimeout(() => {
        onClose();
        setSubmitSuccess(false);
        setFormData(createInitialFormState());
        setStep(1);
        setFormError(null);
        setSubmitError(null);
        setSummary(null);
      }, 3500);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit application');
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-semibold">Operator Signal</h3>
              <p className="text-sm text-snow/60">Start the dossier with the person and business behind the application.</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={updateFormData}
                className={fieldClass}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={updateFormData}
                className={fieldClass}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={updateFormData}
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Business Website or LinkedIn</label>
              <input
                type="url"
                name="website"
                value={formData.website}
                onChange={updateFormData}
                className={fieldClass}
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-semibold">Business Legitimacy</h3>
              <p className="text-sm text-snow/60">Sainpse membership is for operating businesses with something real to exchange.</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Your Role in the Business</label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={updateFormData}
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Registered Company or Venture</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={updateFormData}
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Operating History or Proof of Work</label>
              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={updateFormData}
                className={fieldClass}
              />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-semibold">Membership Path</h3>
              <p className="text-sm text-snow/60">Choose the level of contribution and value-flow channel that fits your business.</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Target Membership Tier</label>
              <select
                name="serviceInterest"
                value={formData.serviceInterest}
                onChange={updateFormData}
                className={`${fieldClass} appearance-none`}
              >
                <option value="">Select a tier</option>
                <option value="associate-member">Associate Member</option>
                <option value="partner-member">Partner Member</option>
                <option value="steward-member">Steward Member</option>
                <option value="founding-council">Founding Council Candidate</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Primary Value Exchange</label>
              <select
                name="engagementType"
                value={formData.engagementType}
                onChange={updateFormData}
                className={`${fieldClass} appearance-none`}
              >
                <option value="">Select exchange</option>
                <option value="discounted-services">Discounted member services</option>
                <option value="co-project-leadership">Co-project leadership</option>
                <option value="research-data">Research, data, or tooling contribution</option>
                <option value="capital-ip">Capital, IP, or venture formation</option>
              </select>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-semibold">Crucible Signal</h3>
              <p className="text-sm text-snow/60">Show us the ambition, ethics, and co-development appetite behind the application.</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Why should Sainpse trust your ambition?</label>
              <textarea
                name="motivation"
                value={formData.motivation}
                onChange={updateFormData}
                className={`${fieldClass} min-h-[120px]`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">AI, Data, or Augmentation Experience</label>
              <textarea
                name="aiExperience"
                value={formData.aiExperience}
                onChange={updateFormData}
                className={`${fieldClass} min-h-[120px]`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Co-project you could start in the next 12 weeks</label>
              <textarea
                name="goals"
                value={formData.goals}
                onChange={updateFormData}
                className={`${fieldClass} min-h-[100px]`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Core service, data, capital, or IP you can contribute</label>
              <textarea
                name="projects"
                value={formData.projects}
                onChange={updateFormData}
                className={`${fieldClass} min-h-[100px]`}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderContent = () => {
    if (submitSuccess) {
      return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="bg-accent/20 p-4 rounded-full mb-4">
            <Check className="w-8 h-8 text-accent" />
          </div>
          <h3 className="text-xl font-semibold mb-2">
            {summary?.headline ?? "Your dossier is in the queue."}
          </h3>
          <p className="text-snow/70 max-w-sm">
            {summary?.nextSteps ?? "Thanks for sharing the signal. We'll review fit, contribution quality, and the best route into the Sainpse ecosystem."}
          </p>
          {summary ? (
            <div className="mt-6 w-full max-w-sm rounded-md border border-white/10 bg-white/5 p-4 text-left">
              <p className="text-xs uppercase tracking-[0.3em] text-accent/70 mb-2">Membership track</p>
              <p className="text-base font-semibold text-snow mb-3">{summary.serviceLabel}</p>
              <div className="flex items-center justify-between text-sm text-snow/70">
                <span>Submission ID</span>
                <span className="font-mono text-snow">#{summary.submissionId}</span>
              </div>
            </div>
          ) : null}
        </div>
      );
    }

    return (
      <>
        <div className="application-modal__heading">
          <div className="application-modal__eyebrow">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Membership dossier
          </div>
          <h2 id="application-title">Apply to the Sainpse Network</h2>
          <p>
            Share enough signal for curation: business legitimacy, reciprocal value, co-project appetite, and ethical fit.
          </p>
          <div className="application-progress" aria-label={`Application step ${step} of 4`}>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`${
                  i <= step ? 'bg-accent' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {submitError && (
            <div className="mb-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-500">
              {submitError}
            </div>
          )}
          {formError && (
            <div className="mb-4 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-200">
              {formError}
            </div>
          )}
          
          {renderStep()}
          
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={(e) => {
                  e.preventDefault();
                  setFormError(null);
                  setStep(s => s - 1);
                }}
                className="px-6 py-2 rounded-md border border-white/10 hover:bg-white/5 transition-colors disabled:opacity-50"
              >
                Previous
              </button>
            )}
            {step < 4 ? (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={(e) => {
                  e.preventDefault();
                  if (validateStep()) {
                    setStep(s => s + 1);
                  }
                }}
                className="px-6 py-2 rounded-md bg-accent text-[#03110f] font-bold hover:bg-[#6be7d4] transition-colors ml-auto disabled:opacity-50"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 rounded-md bg-accent text-[#03110f] font-bold hover:bg-[#6be7d4] transition-colors ml-auto disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending dossier...
                  </>
                ) : (
                  'Send dossier'
                )}
              </button>
            )}
          </div>
        </form>
      </>
    );
  };

  const modalMarkup = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="application-backdrop"
          onClick={() => !isSubmitting && onClose()}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-title"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="application-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="application-modal__close"
              aria-label="Close application"
            >
              <X className="w-6 h-6" />
            </button>
            
            {renderContent()}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') {
    return modalMarkup;
  }

  return createPortal(modalMarkup, document.body);
};

export default JoinModal;
