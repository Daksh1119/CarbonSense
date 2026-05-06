"use client";

import { useEffect, useMemo, useState } from "react";
import Modal from "@/components/ui/Modal";
import Badge from "@/components/Badge";
import Button from "@/components/Button";
import PolicyChat from "@/components/PolicyChat";
import { fetchPolicyById, type PolicyRecord } from "@/lib/policy-compliance-api";
import { getOfficialPolicyUrl } from "@/lib/policy-urls";
import { ExternalLink, Link2, CalendarDays, CheckCircle2, AlertCircle } from "lucide-react";

function formatDate(value?: string | null): string {
  if (!value) return "TBD";
  const dt = new Date(value);
  if (Number.isNaN(dt.getTime())) return "TBD";
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default function PolicyDrawer({
  policyId,
  open,
  onClose,
  onApplyNow,
  onReadDocument,
  onViewFunding,
}: {
  policyId: string | null;
  open: boolean;
  onClose: () => void;
  onApplyNow: (policy: PolicyRecord) => void;
  onReadDocument: (policy: PolicyRecord) => void;
  onViewFunding: (policy: PolicyRecord) => void;
}) {
  const [policy, setPolicy] = useState<PolicyRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open || !policyId) return;
    let mounted = true;
    setLoading(true);
    setError(null);
    fetchPolicyById(policyId)
      .then((data) => { if (mounted) setPolicy(data); })
      .catch((err) => { if (mounted) setError(err instanceof Error ? err.message : "Failed to load policy"); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [open, policyId]);

  const requirements = policy?.requirements || [];
  const benefits = policy?.benefits || [];
  const documentSummary = (policy?.document_summary || {}) as Record<string, unknown>;
  // Always resolve to a verified URL — works even before DB migration
  const official = policy
    ? getOfficialPolicyUrl(policy.short_name, policy.name, policy.external_url)
    : null;

  const summaryBullets = useMemo(() => {
    const candidates = (documentSummary.key_mandates as string[] | undefined) || requirements;
    return candidates.slice(0, 5);
  }, [documentSummary, requirements]);

  return (
    <Modal isOpen={open} onClose={onClose} size="xl" title={policy?.name || "Policy Details"} description={policy?.authority || undefined}>
      {loading ? <p className="text-sm text-slate-400">Loading policy details...</p> : null}
      {error ? <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">{error}</p> : null}
      {policy ? (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            <Badge variant="info">{String(policy.category || "General").toUpperCase()}</Badge>
            <Badge variant="default">{String(policy.layer || "core").toUpperCase()}</Badge>
            <Badge variant="success">{policy.status || "Applicable"}</Badge>
            <Badge variant="info">Match {Math.round(policy.match_score || 0)}%</Badge>
          </div>

          {/* ── Official Source — the most important thing ─────── */}
          <div className={`rounded-xl border p-4 ${official ? "border-teal-500/30 bg-teal-500/5" : "border-slate-700/50 bg-slate-800/30"}`}>
            <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal-300">
              <Link2 className="size-3.5" /> Official Government Source
            </p>
            {official ? (
              <div className="space-y-2">
                <p className="break-all text-xs text-slate-400">{official.url}</p>
                <a
                  href={official.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-400 transition-colors"
                >
                  <ExternalLink className="size-3.5" />
                  Open Official Policy Document ↗
                </a>
              </div>
            ) : (
              <p className="flex items-center gap-1.5 text-xs text-slate-500">
                <AlertCircle className="size-3.5" /> Policy not loaded yet.
              </p>
            )}
          </div>

          <div className="rounded-lg border border-navy-border bg-navy-muted/30 p-4 text-sm text-slate-200">
            {policy.match_reason || "Matched against your organization profile."}
          </div>

          {/* ── Key dates row ─────── */}
          <div className="flex flex-wrap gap-4 text-xs text-slate-400">
            {policy.effective_date && (
              <span className="flex items-center gap-1">
                <CalendarDays className="size-3.5" /> Effective: <span className="text-slate-300">{formatDate(policy.effective_date)}</span>
              </span>
            )}
            {policy.review_date && (
              <span className="flex items-center gap-1">
                <CalendarDays className="size-3.5" /> Review: <span className="text-slate-300">{formatDate(policy.review_date)}</span>
              </span>
            )}
          </div>

          {/* ── Compliance progress ── */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h4 className="text-sm font-semibold text-white">Compliance Status</h4>
              <span className="text-xs text-slate-400">
                {policy.compliance_progress?.completed || 0} of {policy.compliance_progress?.total || requirements.length} requirements met
              </span>
            </div>
            {(policy.compliance_progress?.total || 0) > 0 && (
              <div className="h-2 rounded-full bg-navy-border mb-3">
                <div
                  className="h-2 rounded-full bg-primary transition-all"
                  style={{
                    width: `${Math.round(((policy.compliance_progress?.completed || 0) / (policy.compliance_progress?.total || 1)) * 100)}%`,
                  }}
                />
              </div>
            )}
          </div>

          {/* ── Requirements list ── */}
          <div>
            <h4 className="mb-2 text-sm font-semibold text-white">What this policy requires</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {summaryBullets.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="size-4 text-primary mt-0.5 flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* ── Benefits ── */}
          {benefits.length > 0 && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-white">Benefits of complying</h4>
              <ul className="space-y-2 text-sm text-slate-300">
                {benefits.slice(0, 5).map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ── Requirement rows ── */}
          {requirements.length > 0 && (
            <div>
              <h4 className="mb-2 text-sm font-semibold text-white">Requirement Details</h4>
              <div className="space-y-2">
                {requirements.map((requirement, index) => (
                  <div key={index} className="flex items-center justify-between rounded-lg border border-navy-border bg-background-dark px-3 py-2 text-sm">
                    <span className="text-slate-200">{requirement}</span>
                    <Badge variant="default">Requirement</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── AI Chat ── */}
          <div>
            <h4 className="mb-2 text-sm font-semibold text-white">Ask about this policy</h4>
            <PolicyChat policyId={policy.id} policyName={policy.name} category={policy.category} />
          </div>

          {/* ── Actions ── */}
          <div className="flex flex-wrap gap-3 pt-1 border-t border-navy-border">
            <Button onClick={() => onApplyNow(policy)}>Start Compliance →</Button>

            {/* Read Policy: always opens verified official URL */}
            {official && (
              <a
                href={official.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-navy-border px-4 py-2 text-sm text-slate-300 hover:bg-navy-muted hover:text-white transition-colors"
              >
                <ExternalLink className="size-4" /> Official Document ↗
              </a>
            )}

            {policy.funding && (
              <Button variant="ghost" onClick={() => onViewFunding(policy)}>View Funding</Button>
            )}
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
