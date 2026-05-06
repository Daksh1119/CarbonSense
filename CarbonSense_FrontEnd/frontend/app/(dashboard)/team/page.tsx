"use client";

import { useState } from "react";
import DashboardCard from "@/components/DashboardCard";
import Button from "@/components/Button";
import Badge from "@/components/Badge";
import { Breadcrumb, BackButton } from "@/components/navigation";
import { showSuccessToast, showErrorToast, showInfoToast } from "@/lib/toast";
import {
  Users,
  UserPlus,
  Mail,
  Trash2,
  CheckCircle2,
  XCircle,
  Shield,
  Eye,
  Crown,
  Clock,
  Send,
  Info,
} from "lucide-react";

// ── Role model ────────────────────────────────────────────────
// Manager  → Full access: all features, settings, invites, approvals
// Viewer   → Read-only: dashboards, logs, reports + can upload data
// -----------------------------------------------------------------

type MemberStatus = "active" | "pending" | "declined";
type MemberRole   = "manager" | "viewer";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  status: MemberStatus;
  joinDate: string;
  lastActive?: string;
}

const CURRENT_MANAGER: TeamMember = {
  id: "manager",
  name: "Daksh Patel",
  email: "daksh.hp@somaiya.edu",
  role: "manager",
  status: "active",
  joinDate: "2025-01-05",
  lastActive: "Today",
};

const INITIAL_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Dr. Abhijit Patil",
    email: "abhijit.patil@somaiya.edu",
    role: "viewer",
    status: "active",
    joinDate: "2024-01-15",
    lastActive: "2 days ago",
  },
  {
    id: "2",
    name: "Amogh Iyer",
    email: "amogh.iyer@somaiya.edu",
    role: "viewer",
    status: "active",
    joinDate: "2024-03-22",
    lastActive: "Yesterday",
  },
  {
    id: "3",
    name: "Samartha Koli",
    email: "samartha.koli@somaiya.edu",
    role: "viewer",
    status: "pending",
    joinDate: "2025-04-28",
  },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((p) => p.length > 0 && p !== "Dr." && p !== "Mr." && p !== "Ms.")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function TeamPage() {
  const [members, setMembers] = useState<TeamMember[]>(INITIAL_MEMBERS);
  const [showInviteForm, setShowInviteForm] = useState(false);
  const [inviteName, setInviteName]   = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviting, setInviting]       = useState(false);

  const activeViewers  = members.filter((m) => m.role === "viewer" && m.status === "active");
  const pendingMembers = members.filter((m) => m.status === "pending");

  // ── Actions ───────────────────────────────────────────────
  const handleApprove = (id: string, name: string) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "active", joinDate: new Date().toISOString().split("T")[0] } : m))
    );
    showSuccessToast(`${name} has been granted Viewer access.`);
  };

  const handleDecline = (id: string, name: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    showInfoToast(`${name}'s request has been declined.`);
  };

  const handleRemove = (id: string, name: string) => {
    if (!confirm(`Remove ${name} from your workspace? They will lose all access.`)) return;
    setMembers((prev) => prev.filter((m) => m.id !== id));
    showSuccessToast(`${name} has been removed.`);
  };

  const handleResendInvite = (email: string) => {
    showInfoToast(`Invite resent to ${email}`);
  };

  const handleInvite = async () => {
    if (!inviteEmail.trim()) { showErrorToast("Please enter an email address."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail.trim())) { showErrorToast("Invalid email address."); return; }
    if (members.some((m) => m.email.toLowerCase() === inviteEmail.trim().toLowerCase())) {
      showErrorToast("This person is already in your workspace.");
      return;
    }

    setInviting(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate send

    const newMember: TeamMember = {
      id: Date.now().toString(),
      name: inviteName.trim() || inviteEmail.split("@")[0],
      email: inviteEmail.trim().toLowerCase(),
      role: "viewer",
      status: "pending",
      joinDate: new Date().toISOString().split("T")[0],
    };

    setMembers((prev) => [...prev, newMember]);
    setInviting(false);
    setInviteName("");
    setInviteEmail("");
    setShowInviteForm(false);
    showSuccessToast(`Invite sent to ${newMember.email}`);
  };

  return (
    <div className="space-y-6">
      {/* ── Header ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between">
        <div>
          <Breadcrumb />
          <h1 className="text-3xl font-bold text-white mb-1 mt-4">Team & Access</h1>
          <p className="text-slate-400 text-sm">
            Manage who can access your organization&apos;s CarbonSense workspace.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            icon={<UserPlus className="size-4" />}
            onClick={() => setShowInviteForm((v) => !v)}
          >
            Invite Member
          </Button>
          <BackButton href="/dashboard" label="Back" variant="outline" />
        </div>
      </div>

      {/* ── Stats strip ────────────────────────────────────── */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-navy-border bg-navy-muted/40 p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Active Members</p>
          <p className="text-3xl font-bold text-white">{activeViewers.length + 1}</p>
          <p className="text-xs text-slate-500 mt-1">1 manager + {activeViewers.length} viewer{activeViewers.length !== 1 ? "s" : ""}</p>
        </div>
        <div className="rounded-xl border border-navy-border bg-navy-muted/40 p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Pending Invites</p>
          <p className={`text-3xl font-bold ${pendingMembers.length > 0 ? "text-amber-400" : "text-white"}`}>
            {pendingMembers.length}
          </p>
          <p className="text-xs text-slate-500 mt-1">awaiting approval</p>
        </div>
        <div className="rounded-xl border border-navy-border bg-navy-muted/40 p-4">
          <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Access Model</p>
          <p className="text-lg font-bold text-primary mt-1">Manager → Viewer</p>
          <p className="text-xs text-slate-500 mt-1">2-tier permission model</p>
        </div>
      </div>

      {/* ── Invite form ────────────────────────────────────── */}
      {showInviteForm && (
        <DashboardCard
          title="Invite a Team Member"
          subtitle="They'll receive a Viewer role — read-only access with data upload capability."
          icon={<Send className="size-5 text-primary" />}
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Full Name <span className="text-slate-600">(optional)</span></label>
                <input
                  type="text"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full rounded-lg border border-navy-border bg-navy-muted/50 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1.5">Work Email <span className="text-rose-400">*</span></label>
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="e.g. priya@company.com"
                  onKeyDown={(e) => e.key === "Enter" && handleInvite()}
                  className="w-full rounded-lg border border-navy-border bg-navy-muted/50 px-3 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-navy-border bg-navy-muted/30 px-3 py-2.5">
              <Eye className="size-4 text-slate-500 flex-shrink-0" />
              <div>
                <span className="text-xs text-slate-300 font-medium">Role assigned: Viewer</span>
                <span className="text-xs text-slate-500 ml-2">· Can view dashboards, reports & logs. Can upload emission data.</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="primary"
                icon={<Send className="size-4" />}
                onClick={handleInvite}
              >
                {inviting ? "Sending…" : "Send Invite"}
              </Button>
              <Button variant="ghost" onClick={() => { setShowInviteForm(false); setInviteName(""); setInviteEmail(""); }}>
                Cancel
              </Button>
            </div>
          </div>
        </DashboardCard>
      )}

      {/* ── Your Account (Manager) ─────────────────────────── */}
      <DashboardCard
        title="Your Account"
        subtitle="You are the workspace manager with full access."
        icon={<Crown className="size-5 text-amber-400" />}
      >
        <div className="flex items-center gap-4 p-4 rounded-xl border border-primary/30 bg-primary/5">
          {/* Avatar */}
          <div className="w-14 h-14 rounded-full bg-primary/25 flex items-center justify-center text-primary font-bold text-xl flex-shrink-0">
            {getInitials(CURRENT_MANAGER.name)}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <span className="text-base font-semibold text-white">{CURRENT_MANAGER.name}</span>
              <Badge variant="success">MANAGER</Badge>
              <Badge variant="success">active</Badge>
            </div>
            <p className="text-xs text-slate-400">{CURRENT_MANAGER.email}</p>
            <p className="text-xs text-slate-500 mt-1">
              Full access · Invite &amp; approve members · All features unlocked · Joined {formatDate(CURRENT_MANAGER.joinDate)}
            </p>
          </div>

          {/* Permissions pill */}
          <div className="hidden md:flex items-center gap-1.5 text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 rounded-full px-3 py-1.5 flex-shrink-0">
            <Shield className="size-3.5" /> Full Access
          </div>
        </div>
      </DashboardCard>

      {/* ── Pending Approvals ──────────────────────────────── */}
      {pendingMembers.length > 0 && (
        <DashboardCard
          title="Pending Requests"
          subtitle={`${pendingMembers.length} person${pendingMembers.length !== 1 ? "s" : ""} waiting for your approval`}
          icon={<Clock className="size-5 text-amber-400" />}
        >
          <div className="space-y-3">
            {pendingMembers.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-4 p-4 rounded-lg border border-amber-500/20 bg-amber-500/5"
              >
                <div className="w-10 h-10 rounded-full bg-amber-400/15 flex items-center justify-center text-amber-400 font-semibold text-sm flex-shrink-0">
                  {getInitials(member.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white">{member.name}</p>
                  <p className="text-xs text-slate-400">{member.email}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Requested {formatDate(member.joinDate)} · Will receive Viewer access</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button
                    size="sm"
                    variant="primary"
                    icon={<CheckCircle2 className="size-4" />}
                    onClick={() => handleApprove(member.id, member.name)}
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    icon={<XCircle className="size-4" />}
                    onClick={() => handleDecline(member.id, member.name)}
                    className="text-rose-400 hover:text-rose-300"
                  >
                    Decline
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    icon={<Mail className="size-4" />}
                    onClick={() => handleResendInvite(member.email)}
                  >
                    Resend
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      )}

      {/* ── Active Viewers ─────────────────────────────────── */}
      <DashboardCard
        title="Workspace Viewers"
        subtitle={`${activeViewers.length} active viewer${activeViewers.length !== 1 ? "s" : ""} · Read-only + data upload access`}
        icon={<Users className="size-5 text-slate-400" />}
      >
        {activeViewers.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <div className="rounded-full bg-navy-muted/60 p-4">
              <Users className="size-8 text-slate-600" />
            </div>
            <p className="text-sm text-slate-400">No viewers yet.</p>
            <p className="text-xs text-slate-600 max-w-xs">
              Invite team members above — they&apos;ll be able to view dashboards, logs, and reports, and upload emission data.
            </p>
            <Button
              size="sm"
              variant="outline"
              icon={<UserPlus className="size-4" />}
              onClick={() => setShowInviteForm(true)}
            >
              Invite First Member
            </Button>
          </div>
        ) : (
          <div className="space-y-2">
            {/* Column header */}
            <div className="grid grid-cols-12 gap-2 px-4 pb-1 text-xs text-slate-600 uppercase tracking-wide border-b border-navy-border">
              <span className="col-span-5">Member</span>
              <span className="col-span-2 hidden md:block">Role</span>
              <span className="col-span-3 hidden md:block">Joined</span>
              <span className="col-span-2 text-right">Actions</span>
            </div>

            {activeViewers.map((member) => (
              <div
                key={member.id}
                className="grid grid-cols-12 gap-2 items-center px-4 py-3 rounded-lg hover:bg-navy-muted/30 transition-colors"
              >
                {/* Avatar + name */}
                <div className="col-span-5 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
                    {getInitials(member.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{member.name}</p>
                    <p className="text-xs text-slate-500 truncate">{member.email}</p>
                    {member.lastActive && (
                      <p className="text-xs text-slate-600">Active {member.lastActive}</p>
                    )}
                  </div>
                </div>

                {/* Role */}
                <div className="col-span-2 hidden md:flex items-center gap-1.5">
                  <Eye className="size-3.5 text-slate-500" />
                  <Badge variant="info">Viewer</Badge>
                </div>

                {/* Joined */}
                <div className="col-span-3 hidden md:block">
                  <span className="text-xs text-slate-500">Joined {formatDate(member.joinDate)}</span>
                </div>

                {/* Actions */}
                <div className="col-span-2 flex justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Trash2 className="size-4" />}
                    onClick={() => handleRemove(member.id, member.name)}
                    className="text-slate-500 hover:text-rose-400"
                  >
                    <span className="hidden md:inline">Remove</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </DashboardCard>

      {/* ── Role reference ─────────────────────────────────── */}
      <DashboardCard
        title="Access Reference"
        subtitle="What each role can do in this workspace"
        icon={<Info className="size-5 text-slate-500" />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Manager */}
          <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Crown className="size-4 text-amber-400" />
              <h4 className="text-sm font-semibold text-white">Manager</h4>
              <Badge variant="warning">You</Badge>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-400">
              {[
                "Full dashboard & analytics access",
                "Upload & manage emission records",
                "View all compliance & policy data",
                "Invite, approve & remove team members",
                "Configure settings & integrations",
                "Export reports",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="size-3.5 text-emerald-400 mt-0.5 flex-shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Viewer */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Eye className="size-4 text-primary" />
              <h4 className="text-sm font-semibold text-white">Viewer</h4>
              <Badge variant="info">Team Members</Badge>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-400">
              {[
                "View dashboards & carbon metrics",
                "Read compliance status & policy radar",
                "Browse analytics & detailed logs",
                "Upload emission data entries",
                "View recommendations",
                "Cannot change settings or manage users",
              ].map((item, i) => (
                <li key={item} className="flex items-start gap-2">
                  {i < 5
                    ? <CheckCircle2 className="size-3.5 text-primary mt-0.5 flex-shrink-0" />
                    : <XCircle className="size-3.5 text-rose-400 mt-0.5 flex-shrink-0" />}
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
}
