"use client";

import Modal from "@/components/ui/Modal";
import Button from "@/components/Button";
import { getOfficialPolicyUrl } from "@/lib/policy-urls";
import { ExternalLink, FileText, Link2, AlertCircle } from "lucide-react";

export default function ReadPolicyModal({
  isOpen,
  onClose,
  policy,
}: {
  isOpen: boolean;
  onClose: () => void;
  policy: { name: string; short_name?: string | null; external_url?: string | null; document_summary?: Record<string, unknown> | null } | null;
}) {
  const summary = (policy?.document_summary || {}) as Record<string, unknown>;
  // Resolve via canonical map — works before DB migration
  const official = policy
    ? getOfficialPolicyUrl(
        policy.short_name,
        policy.name,
        policy.external_url
      )
    : null;
  const officialUrl = official?.url || "";

  const gazettRef   = String(summary.gazette_reference || "").trim();
  const keyMandates = (summary.key_mandates as string[] | undefined) || [];
  const appliesTo   = (summary.applies_to  as string[] | undefined) || [];
  const penalties   = (summary.penalties   as string[] | undefined) || [];
  const keyDates    = (summary.key_dates   as string[] | undefined) || [];

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" title={`Policy Document: ${policy?.name || "Policy"}`}>
      {policy ? (
        <div className="space-y-5 text-sm text-slate-300">

          {/* Official URL — prominent CTA at top */}
          {officialUrl ? (
            <div className="flex flex-col gap-2 rounded-xl border border-teal-500/30 bg-teal-500/8 p-4">
              <div className="flex items-center gap-2 text-teal-300 font-semibold text-xs uppercase tracking-wide">
                <Link2 className="size-3.5" /> Official Government / Authority Source
              </div>
              {official && <p className="text-xs text-slate-400 font-medium">{official.label}</p>}
              <p className="text-xs text-slate-500 break-all">{officialUrl}</p>
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-400 transition-colors w-fit"
              >
                <ExternalLink className="size-3.5" />
                Open Official Policy Document ↗
              </a>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs text-slate-500 rounded-lg border border-navy-border bg-navy-muted/30 p-3">
              <AlertCircle className="size-3.5" /> Official URL not yet available for this policy.
            </div>
          )}

          {/* Gazette / Authority */}
          {gazettRef && (
            <p className="text-xs text-slate-500">
              <FileText className="size-3.5 inline mr-1" />
              {gazettRef}
            </p>
          )}

          {/* Key Mandates */}
          {keyMandates.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold text-white text-sm">Key Mandates</h4>
              <ul className="space-y-1.5">
                {keyMandates.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                    <span className="text-primary mt-0.5">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Applies to */}
          {appliesTo.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold text-white text-sm">Who It Applies To</h4>
              <div className="flex flex-wrap gap-2">
                {appliesTo.map((item, i) => (
                  <span key={i} className="rounded-full bg-primary/10 border border-primary/20 px-2.5 py-1 text-xs text-primary">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Penalties */}
          {penalties.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold text-white text-sm">Penalties &amp; Risks</h4>
              <ul className="space-y-1.5">
                {penalties.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                    <span className="text-rose-400 mt-0.5">⚠</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Key Dates */}
          {keyDates.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold text-white text-sm">Key Dates</h4>
              <ul className="space-y-1.5">
                {keyDates.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                    <span className="mt-0.5">📅</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2 border-t border-navy-border">
            {officialUrl && (
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-400 transition-colors"
              >
                <ExternalLink className="size-3.5" /> Open Official Document ↗
              </a>
            )}
            <Button variant="ghost" onClick={onClose}>Close</Button>
          </div>
        </div>
      ) : null}
    </Modal>
  );
}
