'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Building2, Mail, Lock, User, Globe, Eye, EyeOff, CheckCircle2, Shield, ShieldCheck, Award, CheckCircle } from 'lucide-react';
import GoogleSignInButton from '@/components/auth/GoogleSignInButton';
import CountryCodePicker, { COUNTRIES, type Country } from '@/components/auth/CountryCodePicker';
import { signInWithGoogle } from '@/lib/authHelpers';

const INDUSTRIES = ['Energy & Utilities','Manufacturing','Technology & Software','Logistics & Transport','Finance & Banking','Healthcare','Retail & FMCG','Construction & Real Estate','Agriculture','Other'];
const COMPANY_SIZES = ['1–50','51–200','201–1,000','1,000+'];

const AGREEMENT_SECTIONS = [
  { title: '1. Data Processing Agreement', content: 'By using CarbonSense, you agree to process organizational carbon emissions data in accordance with applicable data protection regulations. All data will be used exclusively for carbon management and reporting.' },
  { title: '2. Data Security Responsibilities', content: 'As a designated Manager, you assume responsibility for the accuracy and security of data you upload and must report suspected breaches immediately.' },
  { title: '3. Unauthorized Data Sharing', content: 'You agree not to share organizational carbon data with unauthorized third parties outside its intended reporting and reduction workflow.' },
  { title: '4. Compliance Obligations', content: 'You acknowledge regulatory requirements and agree to ensure all submitted data is truthful, accurate, and corrected promptly when discrepancies are found.' },
  { title: '5. Platform Usage Terms', content: 'You agree to use CarbonSense in good faith. Misuse including data manipulation or fraudulent reporting may result in account suspension.' },
];

const CHECKBOXES = [
  { id: 'c-dpa',  label: 'I agree to the CarbonSense Data Processing Agreement' },
  { id: 'c-resp', label: 'I understand my responsibility for organizational carbon data' },
  { id: 'c-auth', label: "I confirm I am authorized to manage this organization's carbon data" },
];

interface F { email:string; password:string; confirm:string; firstName:string; lastName:string; jobTitle:string; phone:string; company:string; industry:string; size:string; country:string; }
const INIT: F = { email:'',password:'',confirm:'',firstName:'',lastName:'',jobTitle:'',phone:'',company:'',industry:'',size:'',country:'' };
const DEFAULT_COUNTRY = COUNTRIES.find(c => c.code === 'IN')!;

export default function ManagerSignupPage() {
  const router = useRouter();
  const [step, setStep]           = useState(1);
  const [f, setF]                 = useState<F>(INIT);
  const [dialCountry, setDialCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [showPw, setShowPw]       = useState(false);
  const [showCpw, setShowCpw]     = useState(false);
  const [loading, setLoading]     = useState(false);
  const [err, setErr]             = useState('');
  const [checked, setChecked]     = useState<Record<string,boolean>>({});
  const [sig, setSig]             = useState('');

  const set = (k: keyof F, v: string) => setF(p => ({ ...p, [k]: v }));
  const fullPhone = `${dialCountry.dial}${f.phone.replace(/^0+/, '')}`;

  const canNext = (): boolean => {
    if (step === 1) return !!(f.email && f.password && f.confirm && f.password === f.confirm && f.password.length >= 8);
    if (step === 2) return !!(f.firstName && f.lastName && f.company && f.country);
    return true;
  };

  const allChecked = CHECKBOXES.every(c => checked[c.id]);
  const canSubmit  = allChecked && sig.trim().length >= 2 && !loading;

  const handleSubmit = async () => {
    setLoading(true); setErr('');
    try {
      const res = await fetch('/api/auth/manager-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: f.email,
          password: f.password,
          firstName: f.firstName,
          lastName: f.lastName,
          jobTitle: f.jobTitle,
          phone: fullPhone,
          companyName: f.company,   // map form 'company' → API 'companyName'
          industry: f.industry,
          companySize: f.size,       // map form 'size' → API 'companySize'
          country: f.country,
          digitalSignature: sig.trim(),
          consentVersion: 'v1.0',
        }),
      });
      const data = await res.json();
      if (!res.ok) { setErr(data.error || 'Sign-up failed.'); return; }
      router.push('/login/manager?registered=true');
    } catch { setErr('An unexpected error occurred.'); } finally { setLoading(false); }
  };

  const inp = 'w-full px-3 py-2 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/30 transition-colors';
  const lbl = 'block text-xs font-medium text-slate-400 mb-1';
  const STEPS = ['Credentials', 'Profile & Company', 'Agreement'];

  return (
    <div className="relative min-h-screen bg-slate-950 flex overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-teal-500/6 rounded-full blur-3xl animate-[pulse_7s_ease-in-out_infinite]" />
        <div className="absolute bottom-1/3 right-1/3 w-56 h-56 bg-teal-600/5 rounded-full blur-3xl animate-[pulse_9s_ease-in-out_infinite_2s]" />
      </div>

      {/* Left — Form */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative z-10 w-full max-w-md">
          <Link href="/login/manager" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-3 transition-colors">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Manager Login
          </Link>

          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-5 shadow-2xl">
            {/* Header */}
            <div className="flex items-center gap-2.5 mb-4">
              <div className="p-2 bg-teal-500/10 border border-teal-500/20 rounded-xl">
                <Building2 className="w-4 h-4 text-teal-400" />
              </div>
              <div>
                <h1 className="text-base font-bold text-white">Create Manager Account</h1>
                <p className="text-[11px] text-slate-400">Set up your organization&apos;s carbon portal</p>
              </div>
            </div>

            {/* Step indicators */}
            <div className="flex items-center gap-0.5 mb-3">
              {STEPS.map((label, i) => {
                const idx = i + 1; const active = step === idx; const done = step > idx;
                return (
                  <div key={label} className="flex items-center flex-1">
                    <div className="flex items-center gap-1">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 transition-all ${active ? 'bg-teal-500 text-white shadow shadow-teal-500/30' : done ? 'bg-teal-500/20 text-teal-400' : 'bg-slate-700/60 text-slate-500'}`}>
                        {done ? <CheckCircle2 className="w-3 h-3" /> : idx}
                      </div>
                      <span className={`text-[9px] font-medium hidden md:block ${active ? 'text-teal-300' : done ? 'text-slate-400' : 'text-slate-600'}`}>{label}</span>
                    </div>
                    {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-1 transition-colors ${done ? 'bg-teal-500/40' : 'bg-slate-700/50'}`} />}
                  </div>
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="flex gap-1 mb-4">
              {[1, 2, 3].map(s => (
                <div key={s} className={`flex-1 h-0.5 rounded-full transition-all duration-500 ${s <= step ? 'bg-teal-500' : 'bg-slate-700/60'}`} />
              ))}
            </div>

            {err && <div className="mb-3 p-2.5 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400">{err}</div>}

            {/* ── STEP 1 — Credentials ── */}
            {step === 1 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-teal-400 mb-1"><Lock className="w-3.5 h-3.5" /><span className="text-xs font-semibold">Account Credentials</span></div>
                <GoogleSignInButton onClick={async () => { try { await signInWithGoogle(); } catch { setErr('Google sign-up failed.'); } }} label="Sign up with Google" />
                <div className="flex items-center gap-2"><div className="flex-1 h-px bg-slate-700/50" /><span className="text-[10px] uppercase tracking-wider text-slate-500">or email</span><div className="flex-1 h-px bg-slate-700/50" /></div>
                <div>
                  <label className={lbl}>Work Email *</label>
                  <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" /><input id="su-email" type="email" value={f.email} onChange={e => set('email', e.target.value)} placeholder="you@company.com" className={`${inp} pl-9`} /></div>
                </div>
                <div>
                  <label className={lbl}>Password (min. 8 chars) *</label>
                  <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" /><input id="su-pw" type={showPw ? 'text' : 'password'} value={f.password} onChange={e => set('password', e.target.value)} placeholder="••••••••" className={`${inp} pl-9 pr-9`} /><button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">{showPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}</button></div>
                </div>
                <div>
                  <label className={lbl}>Confirm Password *</label>
                  <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" /><input id="su-cpw" type={showCpw ? 'text' : 'password'} value={f.confirm} onChange={e => set('confirm', e.target.value)} placeholder="••••••••" className={`${inp} pl-9 pr-9`} /><button type="button" onClick={() => setShowCpw(!showCpw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">{showCpw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}</button></div>
                  {f.confirm && f.password !== f.confirm && <p className="text-[11px] text-red-400 mt-1">Passwords do not match.</p>}
                </div>
              </div>
            )}

            {/* ── STEP 2 — Profile & Company ── */}
            {step === 2 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-teal-400 mb-1"><User className="w-3.5 h-3.5" /><span className="text-xs font-semibold">Your Details</span></div>
                <div className="grid grid-cols-2 gap-2">
                  <div><label className={lbl}>First Name *</label><input id="su-fn" value={f.firstName} onChange={e => set('firstName', e.target.value)} placeholder="Jane" className={inp} /></div>
                  <div><label className={lbl}>Last Name *</label><input id="su-ln" value={f.lastName} onChange={e => set('lastName', e.target.value)} placeholder="Doe" className={inp} /></div>
                </div>
                <div><label className={lbl}>Job Title</label><input id="su-jt" value={f.jobTitle} onChange={e => set('jobTitle', e.target.value)} placeholder="Sustainability Manager" className={inp} /></div>
                <div>
                  <label className={lbl}>Mobile Number <span className="text-slate-600">(optional)</span></label>
                  <div className="flex gap-2">
                    <CountryCodePicker value={dialCountry} onChange={setDialCountry} />
                    <input id="su-ph" type="tel" value={f.phone} onChange={e => set('phone', e.target.value.replace(/\D/g, ''))} placeholder="98765 43210" className={`${inp} flex-1`} />
                  </div>
                </div>

                <div className="border-t border-slate-700/40 pt-2">
                  <div className="flex items-center gap-2 text-teal-400 mb-2"><Building2 className="w-3.5 h-3.5" /><span className="text-xs font-semibold">Company Details</span></div>
                  <div className="space-y-2">
                    <div><label className={lbl}>Company / Organization Name *</label><input id="su-co" value={f.company} onChange={e => set('company', e.target.value)} placeholder="Acme Corp" className={inp} /></div>
                    <div className="grid grid-cols-2 gap-2">
                      <div><label className={lbl}>Industry</label><select id="su-ind" value={f.industry} onChange={e => set('industry', e.target.value)} className={inp}><option value="">Select...</option>{INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}</select></div>
                      <div><label className={lbl}>Company Size</label><select id="su-sz" value={f.size} onChange={e => set('size', e.target.value)} className={inp}><option value="">Select...</option>{COMPANY_SIZES.map(s => <option key={s} value={s}>{s} emp.</option>)}</select></div>
                    </div>
                    <div><label className={lbl}>Country / Region *</label><div className="relative"><Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" /><input id="su-cn" value={f.country} onChange={e => set('country', e.target.value)} placeholder="India" className={`${inp} pl-9`} /></div></div>
                  </div>
                </div>
              </div>
            )}

            {/* ── STEP 3 — Consent Agreement ── */}
            {step === 3 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-teal-400 mb-1">
                  <Shield className="w-3.5 h-3.5" /><span className="text-xs font-semibold">Manager Agreement</span>
                  <span className="ml-auto text-[9px] text-slate-500 bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded-full">One-time only</span>
                </div>
                <div className="h-40 overflow-y-auto bg-slate-800/40 border border-slate-700/50 rounded-xl p-3 space-y-2.5">
                  {AGREEMENT_SECTIONS.map(s => (
                    <div key={s.title}>
                      <h3 className="text-[10px] font-semibold text-teal-300 mb-0.5">{s.title}</h3>
                      <p className="text-[10px] text-slate-300 leading-relaxed">{s.content}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-2">
                  {CHECKBOXES.map(cb => (
                    <label key={cb.id} className="flex items-start gap-2.5 cursor-pointer group">
                      <div className="mt-0.5 flex-shrink-0">
                        <input id={cb.id} type="checkbox" checked={!!checked[cb.id]} onChange={e => setChecked(p => ({ ...p, [cb.id]: e.target.checked }))} className="sr-only" />
                        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all ${checked[cb.id] ? 'bg-teal-500 border-teal-500' : 'border-slate-500 group-hover:border-teal-400'}`}>
                          {checked[cb.id] && <CheckCircle2 className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                      <span className="text-xs text-slate-200">{cb.label}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Digital Signature <span className="text-slate-500 font-normal">(type your full name)</span></label>
                  <input id="su-sig" type="text" value={sig} onChange={e => setSig(e.target.value)} placeholder="e.g. Jane Doe" className="w-full px-3 py-2.5 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400/30 font-serif italic" />
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-4">
              {step > 1
                ? <button onClick={() => { setErr(''); setStep(s => s - 1); }} className="flex items-center gap-1 px-3 py-2 text-xs text-slate-300 border border-slate-600 rounded-xl hover:bg-slate-800 transition-all"><ArrowLeft className="w-3.5 h-3.5" />Back</button>
                : <div />}
              {step < 3
                ? <button id={`su-next-${step}`} onClick={() => { setErr(''); setStep(s => s + 1); }} disabled={!canNext()} className="flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-teal-500 text-white rounded-xl hover:bg-teal-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow shadow-teal-500/20 active:scale-[0.98]">
                    Continue <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                : <button id="su-submit" onClick={handleSubmit} disabled={!canSubmit} className={`flex items-center gap-1 px-4 py-2 text-xs font-semibold rounded-xl transition-all ${canSubmit ? 'bg-teal-500 text-white hover:bg-teal-400 shadow shadow-teal-500/25 active:scale-[0.98]' : 'bg-slate-700 text-slate-400 cursor-not-allowed'}`}>
                    {loading ? <span className="flex items-center gap-1.5"><div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating...</span> : 'Complete Registration'}
                  </button>}
            </div>

            <p className="text-center text-xs text-slate-500 mt-3">
              Already have an account?{' '}
              <Link href="/login/manager" className="text-teal-400 hover:text-teal-300 font-medium">Sign in</Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right — Trust panel */}
      <div className="hidden lg:flex w-80 flex-col justify-center p-8 bg-slate-900/30 border-l border-slate-800/50">
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-bold text-white mb-2">Join the Platform</h2>
            <p className="text-xs text-slate-400 leading-relaxed">Set up your organization&apos;s carbon intelligence hub. Track emissions, manage your team, and meet compliance obligations.</p>
          </div>
          <div className="space-y-3">
            {[{ icon: ShieldCheck, label: 'SOC 2 compliant infrastructure' }, { icon: Award, label: 'ISO 14064 methodology aligned' }, { icon: CheckCircle, label: 'GDPR-ready data processing' }].map(item => (
              <div key={item.label} className="flex items-center gap-2.5"><div className="p-1.5 bg-teal-500/10 rounded-lg"><item.icon className="w-3.5 h-3.5 text-teal-400" /></div><span className="text-xs text-slate-300">{item.label}</span></div>
            ))}
          </div>
          <div className="space-y-2.5">
            {[{ n: '1', t: 'Create your account' }, { n: '2', t: 'Add personal & company details' }, { n: '3', t: 'Sign agreement & start tracking' }].map(item => (
              <div key={item.n} className="flex items-start gap-2.5">
                <div className="w-5 h-5 bg-teal-500/10 border border-teal-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-[10px] font-bold text-teal-400">{item.n}</span></div>
                <p className="text-xs text-slate-400">{item.t}</p>
              </div>
            ))}
          </div>
          <div className="p-3 bg-teal-500/5 border border-teal-500/15 rounded-xl">
            <p className="text-[11px] text-teal-300/80 leading-relaxed">&ldquo;CarbonSense gives us the visibility we need to make data-driven decisions about our carbon reduction strategy.&rdquo;</p>
            <p className="text-[11px] text-slate-500 mt-1.5">— CarbonSense Platform</p>
          </div>
        </div>
      </div>
    </div>
  );
}
