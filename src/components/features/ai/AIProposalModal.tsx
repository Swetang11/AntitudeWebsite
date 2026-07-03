import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Sparkles, Building2, Briefcase, FileOutput, Loader2, CheckCircle2 } from 'lucide-react';
import { useUIStore } from '../../../store';
import { Button } from '../../ui/Button';

export function AIProposalModal() {
  const { isProposalOpen, setProposalOpen } = useUIStore();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({ clientName: '', projectType: '', budget: '' });

  const handleGenerate = () => {
    setStep(2);
    // Simulate generation time
    setTimeout(() => {
      setStep(3);
    }, 2500);
  };

  const handleClose = () => {
    setProposalOpen(false);
    setTimeout(() => {
      setStep(1);
      setFormData({ clientName: '', projectType: '', budget: '' });
    }, 300);
  };

  if (!isProposalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-secondary-900/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white dark:bg-secondary-900 rounded-3xl shadow-2xl overflow-hidden border border-secondary-200 dark:border-secondary-800"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-secondary-100 dark:border-secondary-800 bg-gradient-to-r from-orange-50 to-white dark:from-secondary-800 dark:to-secondary-900">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-orange-400 shadow-md">
                <FileOutput className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-secondary-900 dark:text-white flex items-center gap-2">
                  Proposal Generator <Sparkles className="h-4 w-4 text-accent-500" />
                </h3>
                <p className="text-sm text-secondary-500 dark:text-secondary-400">Generate winning proposals in seconds</p>
              </div>
            </div>
            <button 
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-secondary-100 dark:hover:bg-secondary-800 text-secondary-500 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-8">
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                      Client Name
                    </label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary-400" />
                      <input 
                        type="text" 
                        value={formData.clientName}
                        onChange={e => setFormData({...formData, clientName: e.target.value})}
                        placeholder="e.g. Acme Corp"
                        className="w-full pl-10 pr-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl focus:ring-2 focus:ring-accent-500 outline-none text-secondary-900 dark:text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-1">
                      Project Type
                    </label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-secondary-400" />
                      <input 
                        type="text" 
                        value={formData.projectType}
                        onChange={e => setFormData({...formData, projectType: e.target.value})}
                        placeholder="e.g. Enterprise Cloud Migration"
                        className="w-full pl-10 pr-4 py-3 bg-secondary-50 dark:bg-secondary-800 border border-secondary-200 dark:border-secondary-700 rounded-xl focus:ring-2 focus:ring-accent-500 outline-none text-secondary-900 dark:text-white"
                      />
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={handleGenerate} 
                  disabled={!formData.clientName || !formData.projectType}
                  className="w-full bg-gradient-to-r from-accent-500 to-orange-500 hover:from-accent-600 hover:to-orange-600 text-white py-4 rounded-xl shadow-lg shadow-accent-500/25 flex items-center justify-center gap-2 text-lg transition-all"
                >
                  <Sparkles className="h-5 w-5" />
                  Generate Proposal
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 flex flex-col items-center justify-center text-center space-y-6">
                <div className="relative flex items-center justify-center w-24 h-24">
                  <div className="absolute inset-0 rounded-full border-4 border-secondary-100 dark:border-secondary-800"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-accent-500 border-t-transparent animate-spin"></div>
                  <FileText className="h-8 w-8 text-accent-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-secondary-900 dark:text-white mb-2">Analyzing Requirements...</h4>
                  <p className="text-secondary-500 dark:text-secondary-400 max-w-sm mx-auto">
                    Our AI is drafting a customized proposal for {formData.clientName || 'your client'} leveraging our knowledge base.
                  </p>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                <div className="flex items-center gap-3 text-success-600 mb-6 bg-success-50 dark:bg-success-900/20 p-4 rounded-xl border border-success-200 dark:border-success-800/50">
                  <CheckCircle2 className="h-6 w-6" />
                  <span className="font-semibold text-success-700 dark:text-success-400">Proposal Generated Successfully!</span>
                </div>

                <div className="bg-secondary-50 dark:bg-secondary-950 rounded-xl p-6 border border-secondary-200 dark:border-secondary-800 h-[300px] overflow-y-auto font-mono text-sm text-secondary-800 dark:text-secondary-300">
                  <div className="text-center font-bold text-lg mb-8 uppercase text-secondary-900 dark:text-white">
                    Project Proposal: {formData.projectType}<br/>
                    <span className="text-sm font-normal text-secondary-500">Prepared for: {formData.clientName}</span>
                  </div>
                  
                  <div className="space-y-4">
                    <p><strong>1. Executive Summary</strong><br/>
                    This proposal outlines a strategic approach to implementing {formData.projectType} for {formData.clientName}. By leveraging Antitude's enterprise-grade infrastructure...</p>
                    
                    <p><strong>2. Proposed Solution Architecture</strong><br/>
                    Our team will deploy a robust, scalable architecture prioritizing security and zero-downtime deployment. Key deliverables include:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Phase 1: Discovery & Assessment</li>
                      <li>Phase 2: Cloud Infrastructure Setup</li>
                      <li>Phase 3: Migration & Integration</li>
                    </ul>

                    <p><strong>3. Estimated Timeline & Resources</strong><br/>
                    Total project duration is estimated at 12-14 weeks, requiring a dedicated team of 1 Solutions Architect, 2 Senior Engineers...</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>
                    Generate Another
                  </Button>
                  <Button className="flex-1 bg-primary-600 hover:bg-primary-700 text-white">
                    Download PDF
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
