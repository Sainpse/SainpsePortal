import React from 'react';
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

  const fieldClass = 'w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-snow placeholder:text-snow/40 focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none transition';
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
              <h3 className="text-xl font-semibold">Personal & Contact Information</h3>
              <p className="text-sm text-snow/60">Tell us how we can reach out once your spot opens up.</p>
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
              <label className="block text-sm font-medium mb-2 text-snow/80">LinkedIn or Personal Website</label>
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
              <h3 className="text-xl font-semibold">Professional Background</h3>
              <p className="text-sm text-snow/60">Give us a quick snapshot of where you are today.</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Current Job Title</label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={updateFormData}
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Company</label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={updateFormData}
                className={fieldClass}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Years of Experience</label>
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
              <h3 className="text-xl font-semibold">Area of Interest</h3>
              <p className="text-sm text-snow/60">Help us tailor updates to the initiatives you care about.</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Service Interest</label>
              <select
                name="serviceInterest"
                value={formData.serviceInterest}
                onChange={updateFormData}
                className={`${fieldClass} appearance-none`}
              >
                <option value="">Select a service</option>
                <option value="modernization">Modernization</option>
                <option value="automation">Automation</option>
                <option value="ai-development">AI Development</option>
                <option value="data-science">Data Science</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Engagement Type</label>
              <select
                name="engagementType"
                value={formData.engagementType}
                onChange={updateFormData}
                className={`${fieldClass} appearance-none`}
              >
                <option value="">Select type</option>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="freelance">Freelance</option>
                <option value="collaboration">Collaboration</option>
              </select>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-semibold">Motivation & Technical Experience</h3>
              <p className="text-sm text-snow/60">Share what excites you and where you are in your AI journey.</p>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Why are you interested in joining?</label>
              <textarea
                name="motivation"
                value={formData.motivation}
                onChange={updateFormData}
                className={`${fieldClass} min-h-[120px]`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">AI/LLM Experience</label>
              <textarea
                name="aiExperience"
                value={formData.aiExperience}
                onChange={updateFormData}
                className={`${fieldClass} min-h-[120px]`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Focus areas for the next 12 weeks</label>
              <textarea
                name="goals"
                value={formData.goals}
                onChange={updateFormData}
                className={`${fieldClass} min-h-[100px]`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-snow/80">Flagship project or use case</label>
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
          <div className="bg-emerald-500/20 p-4 rounded-full mb-4">
            <Check className="w-8 h-8 text-emerald-500" />
          </div>
          <h3 className="text-xl font-semibold mb-2">
            {summary?.headline ?? "You're on the watchlist!"}
          </h3>
          <p className="text-snow/70 max-w-sm">
            {summary?.nextSteps ?? "Thanks for sharing your details. We'll reach out with curated drops and collaboration windows as soon as they open."}
          </p>
          {summary ? (
            <div className="mt-6 w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-4 text-left">
              <p className="text-xs uppercase tracking-[0.3em] text-accent/70 mb-2">Service track</p>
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
        <div className="mb-8">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-accent/70 mb-3">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Priority access
          </div>
          <h2 className="text-2xl font-bold mb-2">Join the Sainpse Watchlist</h2>
          <p className="text-sm text-snow/70 mb-4">
            Share a few signals about your work so we can tailor early access, pilot invites, and curated partnerships.
          </p>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full ${
                  i <= step ? 'bg-emerald-500' : 'bg-white/10'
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
                className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors disabled:opacity-50"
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
                className="px-6 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 transition-colors ml-auto disabled:opacity-50"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 transition-colors ml-auto disabled:opacity-50 flex items-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit'
                )}
              </button>
            )}
          </div>
        </form>
      </>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => !isSubmitting && onClose()}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="relative w-full max-w-2xl rounded-3xl border border-white/10 bg-gradient-to-b from-midnight via-midnight/95 to-black/80 p-8 shadow-2xl shadow-accent/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="absolute right-4 top-4 text-snow/50 hover:text-snow transition-colors disabled:opacity-50"
            >
              <X className="w-6 h-6" />
            </button>
            
            {renderContent()}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default JoinModal;
