import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock,
  ShieldCheck,
  Users,
  Calendar,
  ArrowLeftRight,
  FileSpreadsheet,
  Printer,
  CheckCircle2,
  AlertCircle,
  Lock,
  Terminal,
  Building2,
  ClipboardCheck,
  History,
  LogIn,
  LogOut,
  X,
  ChevronRight,
  Database,
  Server,
  ShieldAlert,
  Sparkles,
  Download
} from 'lucide-react';

/**
 * WhateverWorx - Multi-Location Workforce Management Dashboard Prototype
 * Built for Whatever Alternative Smoke Shops (TN & MS Stores, Central Warehouse, Corporate HR)
 * Demonstrates Three-Tier Architecture (React UI -> Express REST/RBAC API -> PostgreSQL ACID/Audit Layer)
 */

// Seeded Locations matching locations table (TN & MS)
const LOCATIONS = [
  { id: 1, name: 'Store 1 - Highland', type: 'Retail', state: 'TN', address: '574 S. Highland St., Memphis, TN' },
  { id: 2, name: 'Store 2 - Midtown', type: 'Retail', state: 'TN', address: '2027 Madison Ave, Memphis, TN' },
  { id: 3, name: 'Store 3 - Cordova', type: 'Retail', state: 'TN', address: '981 N Germantown Pkwy, Cordova, TN' },
  { id: 4, name: 'Store 4 - Olive Branch', type: 'Retail', state: 'MS', address: '4850 Goodman Road STE 104, Olive Branch, MS' },
  { id: 5, name: 'Warehouse', type: 'Warehouse', state: 'TN', address: '3410 Democrat Rd, Memphis, TN' },
  { id: 6, name: 'Corporate HR Office', type: 'Corporate', state: 'TN', address: '546 S Highland St, Suite 200, Memphis, TN' },
];


const DEMO_USERS = {
  employee: {
    id: 101,
    firstName: 'Mary',
    lastName: 'Schrotenboer',
    fullName: 'Mary Schrotenboer',
    role: 'employee',
    roleLabel: 'Retail Associate (employee)',
    locationId: 1,
    locationName: 'Store 1 - Highland (TN)',
    email: 'mary.schrotenboer@whateverworx.local',
  },
  manager: {
    id: 201,
    firstName: 'Ashley',
    lastName: 'Conquest',
    fullName: 'Ashley Conquest',
    role: 'manager',
    roleLabel: 'Store Manager (manager)',
    locationId: 1,
    locationName: 'Store 1 - Highland (TN)',
    email: 'ashley.conquest@whateverworx.local',
  },
  admin_hr: {
    id: 301,
    firstName: 'Jordan',
    lastName: 'Geiser',
    fullName: 'Jordan Geiser',
    role: 'admin_hr',
    roleLabel: 'HR & Payroll Admin (admin_hr)',
    locationId: 6,
    locationName: 'Corporate HR Office (TN)',
    email: 'jordan.geiser@whateverworx.local',
  },
};

// Seeded Employees across all sites (hourlyRate hidden from employee API payloads via RBAC)
const INITIAL_EMPLOYEES = [
  { id: 101, name: 'Alex Rivera', role: 'employee', locationId: 1, hourlyRate: 15.50, regHours: 40.0, otHours: 4.0 },
  { id: 102, name: 'Sam Chen', role: 'employee', locationId: 1, hourlyRate: 15.00, regHours: 36.0, otHours: 0.0 },
  { id: 201, name: 'Jordan Vance', role: 'manager', locationId: 1, hourlyRate: 22.00, regHours: 40.0, otHours: 2.5 },
  { id: 103, name: 'Maya Lin', role: 'employee', locationId: 2, hourlyRate: 15.75, regHours: 38.5, otHours: 0.0 },
  { id: 104, name: 'Carlos Mendez', role: 'employee', locationId: 3, hourlyRate: 16.00, regHours: 40.0, otHours: 3.0 },
  { id: 105, name: 'Taylor Brooks', role: 'employee', locationId: 4, hourlyRate: 16.00, regHours: 32.0, otHours: 0.0 },
  { id: 106, name: 'Devon Hayes', role: 'employee', locationId: 5, hourlyRate: 17.50, regHours: 40.0, otHours: 5.0 },
  { id: 301, name: 'Morgan Ellis', role: 'admin_hr', locationId: 6, hourlyRate: 26.50, regHours: 40.0, otHours: 0.0 },
];

// Seeded Weekly Shifts for Store 1 - Highland (TN)
const INITIAL_SHIFTS = [
  { id: 501, locationId: 1, userId: 101, employeeName: 'Alex Rivera', day: 'Mon', date: 'Dec 7', startTime: '09:00 AM', endTime: '05:00 PM', status: 'scheduled' },
  { id: 502, locationId: 1, userId: 101, employeeName: 'Alex Rivera', day: 'Tue', date: 'Dec 8', startTime: '12:00 PM', endTime: '08:00 PM', status: 'scheduled' },
  { id: 503, locationId: 1, userId: 101, employeeName: 'Alex Rivera', day: 'Thu', date: 'Dec 10', startTime: '09:00 AM', endTime: '05:00 PM', status: 'scheduled' },
  { id: 504, locationId: 1, userId: 101, employeeName: 'Alex Rivera', day: 'Fri', date: 'Dec 11', startTime: '01:00 PM', endTime: '09:00 PM', status: 'scheduled' },
  { id: 505, locationId: 1, userId: 102, employeeName: 'Sam Chen', day: 'Mon', date: 'Dec 7', startTime: '01:00 PM', endTime: '09:00 PM', status: 'scheduled' },
  { id: 506, locationId: 1, userId: 102, employeeName: 'Sam Chen', day: 'Wed', date: 'Dec 9', startTime: '09:00 AM', endTime: '05:00 PM', status: 'scheduled' },
  { id: 507, locationId: 1, userId: 102, employeeName: 'Sam Chen', day: 'Sat', date: 'Dec 12', startTime: '10:00 AM', endTime: '06:00 PM', status: 'scheduled' },
  { id: 508, locationId: 1, userId: 201, employeeName: 'Jordan Vance', day: 'Tue', date: 'Dec 8', startTime: '08:30 AM', endTime: '04:30 PM', status: 'scheduled' },
  { id: 509, locationId: 1, userId: 201, employeeName: 'Jordan Vance', day: 'Thu', date: 'Dec 10', startTime: '08:30 AM', endTime: '04:30 PM', status: 'scheduled' },
];

// Seeded Pending Shift Swaps
const INITIAL_SWAPS = [
  {
    id: 12,
    shiftId: 507,
    locationId: 1,
    shiftSummary: 'Sat Dec 12 • 10:00 AM - 06:00 PM',
    requestingUserId: 102,
    requestingName: 'Sam Chen',
    targetUserId: 101,
    targetName: 'Alex Rivera',
    status: 'pending',
    requestedAt: '2026-12-03 14:20',
  },
];

// Seeded Time Punches
const INITIAL_PUNCHES = [
  {
    id: 14,
    userId: 101,
    employeeName: 'Alex Rivera',
    locationId: 1,
    date: '2026-12-02',
    clockIn: '09:00',
    clockOut: '17:00',
    status: 'closed',
  },
  {
    id: 15,
    userId: 102,
    employeeName: 'Sam Chen',
    locationId: 1,
    date: '2026-12-02',
    clockIn: '13:02',
    clockOut: '21:00',
    status: 'closed',
  },
];

// Seeded Immutable Punch Audit Logs
const INITIAL_AUDIT_LOGS = [
  {
    id: 901,
    punchId: 11,
    employeeName: 'Sam Chen',
    changedBy: 'Jordan Vance (Manager)',
    oldRange: '2026-11-30 13:00 -> [MISSING]',
    newRange: '2026-11-30 13:00 -> 21:00',
    reason: 'Missed closing punch; verified register closeout timestamp.',
    changedAt: '2026-12-01 09:14:22',
  },
];

// Seeded HR Training Modules
const INITIAL_TRAINING = [
  {
    id: 1,
    title: 'Age Verification & ID Compliance (TN & MS)',
    description: 'Mandatory 21+ ID verification protocol and state compliance laws across TN and MS retail stores.',
    status: 'Verified',
    completedAt: '2026-10-14',
    verifiedBy: 'Morgan Ellis (HR)',
  },
  {
    id: 2,
    title: 'Workplace Harassment & Conduct Policy',
    description: 'Annual workplace standards, respectful conduct, and confidential HR reporting procedures.',
    status: 'Verified',
    completedAt: '2026-10-15',
    verifiedBy: 'Morgan Ellis (HR)',
  },
  {
    id: 3,
    title: 'POS Register & Cash Handling Procedures',
    description: 'Opening/closing drawer counts, receipt reconciliation, and safe drop verification.',
    status: 'Pending',
    completedAt: null,
    verifiedBy: null,
  },
];

export default function App() {
  // Active RBAC Role State ('employee' | 'manager' | 'admin_hr')
  const [activeRole, setActiveRole] = useState('employee');
  const activeUser = DEMO_USERS[activeRole];

  // Live Clock State
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Application Data State (mirrors PostgreSQL tables)
  const [employees] = useState(INITIAL_EMPLOYEES);
  const [shifts, setShifts] = useState(INITIAL_SHIFTS);
  const [swaps, setSwaps] = useState(INITIAL_SWAPS);
  const [punches, setPunches] = useState(INITIAL_PUNCHES);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [training, setTraining] = useState(INITIAL_TRAINING);

  // Employee Active Shift Clock State
  const [activePunchId, setActivePunchId] = useState(null);
  const [clockInTimeStr, setClockInTimeStr] = useState(null);

  // Shift Swap Modal State
  const [swapModalShift, setSwapModalShift] = useState(null);
  const [swapTargetId, setSwapTargetId] = useState(102);

  // Manager Punch Editor State
  const [selectedPunchId, setSelectedPunchId] = useState(14);
  const [editClockIn, setEditClockIn] = useState('09:00');
  const [editClockOut, setEditClockOut] = useState('17:00');
  const [editReason, setEditReason] = useState('');
  const [editError, setEditError] = useState('');

  // Admin/HR Filter & Print Modal State
  const [siteFilter, setSiteFilter] = useState('ALL');
  const [showPrintSummary, setShowPrintSummary] = useState(false);

  // Toast Feedback Banner
  const [toast, setToast] = useState(null);
  const triggerToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4200);
  };

  // Live API & PostgreSQL Console State
  const [showConsole, setShowConsole] = useState(true);
  const [apiLogs, setApiLogs] = useState([
    {
      id: 1,
      timestamp: '17:12:04',
      method: 'GET',
      endpoint: '/api/auth/session',
      role: 'employee',
      status: 200,
      summary: 'Verified HTTP-only JWT cookie; stripped hourly_rate from response payload.',
      sql: 'SELECT id, first_name, last_name, role, location_id FROM users WHERE id = $1;',
    },
  ]);

  const logApiEvent = ({ method, endpoint, role, status, summary, sql }) => {
    const timeStr = new Date().toTimeString().slice(0, 8);
    setApiLogs((prev) => [
      {
        id: Date.now() + Math.random(),
        timestamp: timeStr,
        method,
        endpoint,
        role,
        status,
        summary,
        sql,
      },
      ...prev.slice(0, 14),
    ]);
  };

  // Handle Role Switch
  const handleRoleSwitch = (newRole) => {
    setActiveRole(newRole);
    const target = DEMO_USERS[newRole];
    logApiEvent({
      method: 'POST',
      endpoint: '/api/auth/switch-demo-role',
      role: newRole,
      status: 200,
      summary: `RBAC context switched to ${target.fullName} (${newRole}) • Site: ${target.locationName}`,
      sql: `SET LOCAL app.current_user_id = '${target.id}'; SET LOCAL app.current_role = '${newRole}';`,
    });
  };

  // --- EMPLOYEE ACTIONS ---
  const handleClockIn = () => {
    if (activePunchId) return;
    const formattedTime = now.toTimeString().slice(0, 5);
    const newId = Math.max(...punches.map((p) => p.id), 15) + 1;
    const newPunch = {
      id: newId,
      userId: activeUser.id,
      employeeName: activeUser.fullName,
      locationId: activeUser.locationId,
      date: '2026-12-03',
      clockIn: formattedTime,
      clockOut: null,
      status: 'open',
    };
    setPunches((prev) => [newPunch, ...prev]);
    setActivePunchId(newId);
    setClockInTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));

    logApiEvent({
      method: 'POST',
      endpoint: '/api/punches/clock-in',
      role: activeRole,
      status: 201,
      summary: `Recorded open time_punch #${newId} at Store 1 - Highland (TN).`,
      sql: `INSERT INTO time_punches (user_id, location_id, clock_in) VALUES (${activeUser.id}, 1, NOW()) RETURNING id;`,
    });
    triggerToast(`Clocked in at ${formattedTime} • Store 1 - Highland (TN)`);
  };

  const handleClockOut = () => {
    if (!activePunchId) return;
    const formattedTime = now.toTimeString().slice(0, 5);
    setPunches((prev) =>
      prev.map((p) => (p.id === activePunchId ? { ...p, clockOut: formattedTime, status: 'closed' } : p))
    );
    logApiEvent({
      method: 'PATCH',
      endpoint: `/api/punches/${activePunchId}/clock-out`,
      role: activeRole,
      status: 200,
      summary: `Closed time_punch #${activePunchId} at ${formattedTime}.`,
      sql: `UPDATE time_punches SET clock_out = NOW() WHERE id = ${activePunchId} AND user_id = ${activeUser.id};`,
    });
    triggerToast(`Clocked out at ${formattedTime} • Shift recorded.`);
    setActivePunchId(null);
    setClockInTimeStr(null);
  };

  const handleCreateSwapRequest = (e) => {
    e.preventDefault();
    if (!swapModalShift) return;
    const targetEmp = employees.find((emp) => emp.id === Number(swapTargetId));
    const newSwapId = Math.max(...swaps.map((s) => s.id), 12) + 1;
    const newSwap = {
      id: newSwapId,
      shiftId: swapModalShift.id,
      locationId: 1,
      shiftSummary: `${swapModalShift.day} ${swapModalShift.date} • ${swapModalShift.startTime} - ${swapModalShift.endTime}`,
      requestingUserId: activeUser.id,
      requestingName: activeUser.fullName,
      targetUserId: targetEmp.id,
      targetName: targetEmp.name,
      status: 'pending',
      requestedAt: '2026-12-03 17:15',
    };
    setSwaps((prev) => [newSwap, ...prev]);
    logApiEvent({
      method: 'POST',
      endpoint: '/api/swaps',
      role: activeRole,
      status: 201,
      summary: `Created pending shift_swap #${newSwapId} for ${targetEmp.name} (awaiting manager approval).`,
      sql: `INSERT INTO shift_swaps (shift_id, requesting_user_id, target_user_id, status) VALUES (${swapModalShift.id}, ${activeUser.id}, ${targetEmp.id}, 'pending');`,
    });
    triggerToast(`Swap request submitted to ${targetEmp.name} (Pending Manager Approval)`);
    setSwapModalShift(null);
  };

  const handleCompleteTraining = (moduleId) => {
    setTraining((prev) =>
      prev.map((m) =>
        m.id === moduleId
          ? { ...m, status: 'Completed (Awaiting HR)', completedAt: '2026-12-03' }
          : m
      )
    );
    logApiEvent({
      method: 'PATCH',
      endpoint: `/api/training/${moduleId}/complete`,
      role: activeRole,
      status: 200,
      summary: `Marked training module #${moduleId} completed in user_training.`,
      sql: `UPDATE user_training SET completed_at = NOW() WHERE user_id = ${activeUser.id} AND module_id = ${moduleId};`,
    });
    triggerToast('Training module marked complete and queued for HR verification.');
  };

  // --- MANAGER ACTIONS ---
  const handleSwapDecision = (swapId, decision) => {
    const targetSwap = swaps.find((s) => s.id === swapId);
    if (!targetSwap) return;

    setSwaps((prev) =>
      prev.map((s) => (s.id === swapId ? { ...s, status: decision } : s))
    );

    if (decision === 'approved') {
      // Atomic schedule reassignment
      setShifts((prev) =>
        prev.map((sh) =>
          sh.id === targetSwap.shiftId
            ? { ...sh, userId: targetSwap.targetUserId, employeeName: targetSwap.targetName }
            : sh
        )
      );
      logApiEvent({
        method: 'PATCH',
        endpoint: `/api/swaps/${swapId}/approve`,
        role: activeRole,
        status: 200,
        summary: `ACID TX Committed: Approved swap #${swapId} & reassigned shift #${targetSwap.shiftId} to ${targetSwap.targetName}.`,
        sql: `BEGIN; UPDATE shift_swaps SET status='approved', reviewed_by_manager_id=201 WHERE id=${swapId}; UPDATE shifts SET user_id=${targetSwap.targetUserId} WHERE id=${targetSwap.shiftId}; COMMIT;`,
      });
      triggerToast(`Swap #${swapId} approved! Shift reassigned to ${targetSwap.targetName}.`);
    } else {
      logApiEvent({
        method: 'PATCH',
        endpoint: `/api/swaps/${swapId}/deny`,
        role: activeRole,
        status: 200,
        summary: `Denied shift_swap #${swapId}; original shift assignment retained.`,
        sql: `UPDATE shift_swaps SET status='denied', reviewed_by_manager_id=201 WHERE id=${swapId};`,
      });
      triggerToast(`Swap #${swapId} denied.`, 'info');
    }
  };

  const handleSelectPunchForEdit = (punchId) => {
    const idNum = Number(punchId);
    setSelectedPunchId(idNum);
    const found = punches.find((p) => p.id === idNum);
    if (found) {
      setEditClockIn(found.clockIn || '09:00');
      setEditClockOut(found.clockOut || '17:00');
    }
    setEditError('');
  };

  const handleSaveAuditedPunch = (e) => {
    e.preventDefault();
    if (!editReason.trim()) {
      setEditError('Mandatory audit reason is required before saving a punch edit.');
      logApiEvent({
        method: 'PATCH',
        endpoint: `/api/punches/${selectedPunchId}`,
        role: activeRole,
        status: 400,
        summary: 'Validation Blocked: Attempted punch modification without mandatory audit reason.',
        sql: '-- Rejected before transaction: reason IS NULL OR length(trim(reason)) = 0',
      });
      return;
    }

    const targetPunch = punches.find((p) => p.id === selectedPunchId);
    if (!targetPunch) return;

    const oldRange = `${targetPunch.date} ${targetPunch.clockIn} -> ${targetPunch.clockOut || 'OPEN'}`;
    const newRange = `${targetPunch.date} ${editClockIn} -> ${editClockOut}`;

    setPunches((prev) =>
      prev.map((p) =>
        p.id === selectedPunchId
          ? { ...p, clockIn: editClockIn, clockOut: editClockOut, status: 'closed' }
          : p
      )
    );

    const newLog = {
      id: Math.max(...auditLogs.map((l) => l.id), 901) + 1,
      punchId: selectedPunchId,
      employeeName: targetPunch.employeeName,
      changedBy: 'Jordan Vance (Manager)',
      oldRange,
      newRange,
      reason: editReason.trim(),
      changedAt: new Date().toISOString().replace('T', ' ').slice(0, 19),
    };

    setAuditLogs((prev) => [newLog, ...prev]);
    setEditReason('');
    setEditError('');

    logApiEvent({
      method: 'PATCH',
      endpoint: `/api/punches/${selectedPunchId}`,
      role: activeRole,
      status: 200,
      summary: `ACID TX Committed: Updated time_punch #${selectedPunchId} & inserted immutable record in punch_audit_logs.`,
      sql: `BEGIN; UPDATE time_punches SET clock_in='${editClockIn}', clock_out='${editClockOut}', edited_by=201 WHERE id=${selectedPunchId}; INSERT INTO punch_audit_logs (punch_id, changed_by_user_id, reason) VALUES (${selectedPunchId}, 201, '${newLog.reason}'); COMMIT;`,
    });
    triggerToast(`Punch #${selectedPunchId} updated & logged to punch_audit_logs.`);
  };

  const handleTestUnauthorizedCrossStore = () => {
    logApiEvent({
      method: 'GET',
      endpoint: '/api/locations/4/schedules',
      role: activeRole,
      status: 403,
      summary: 'RBAC Guard Blocked: Manager scoped to location_id=1 (Store 1 TN) denied access to location_id=4 (Store 4 MS).',
      sql: '-- Blocked by Express requireLocationScope middleware before query execution (403 Forbidden)',
    });
    triggerToast('RBAC Blocked (403 Forbidden): Manager scoped strictly to Store 1 - Highland (TN).', 'error');
  };

  // --- ADMIN / HR PAYROLL ENGINE ---
  const filteredPayrollRows = useMemo(() => {
    return employees
      .filter((emp) => siteFilter === 'ALL' || emp.locationId === Number(siteFilter))
      .map((emp) => {
        const loc = LOCATIONS.find((l) => l.id === emp.locationId);
        const regPay = emp.regHours * emp.hourlyRate;
        const otPay = emp.otHours * (emp.hourlyRate * 1.5);
        const grossPay = regPay + otPay;
        return {
          ...emp,
          locationLabel: loc ? `${loc.name} (${loc.state})` : 'Unknown',
          regPay,
          otPay,
          grossPay,
        };
      });
  }, [employees, siteFilter]);

  const payrollTotals = useMemo(() => {
    return filteredPayrollRows.reduce(
      (acc, row) => ({
        regHours: acc.regHours + row.regHours,
        otHours: acc.otHours + row.otHours,
        grossPay: acc.grossPay + row.grossPay,
      }),
      { regHours: 0, otHours: 0, grossPay: 0 }
    );
  }, [filteredPayrollRows]);

  const handleExportCsv = () => {
    const headers = ['Employee ID', 'Employee Name', 'Role', 'Location', 'Regular Hours', 'Overtime Hours (1.5x)', 'Hourly Rate ($)', 'Gross Pay ($)'];
    const lines = filteredPayrollRows.map((r) =>
      [
        r.id,
        `"${r.name}"`,
        r.role,
        `"${r.locationLabel}"`,
        r.regHours.toFixed(2),
        r.otHours.toFixed(2),
        r.hourlyRate.toFixed(2),
        r.grossPay.toFixed(2),
      ].join(',')
    );
    const csvContent = [headers.join(','), ...lines].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `WhateverWorx_Payroll_2026-11-30_to_2026-12-06_${siteFilter}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    logApiEvent({
      method: 'GET',
      endpoint: `/api/payroll/export?format=csv&site=${siteFilter}`,
      role: activeRole,
      status: 200,
      summary: `Generated accounting CSV summary (${filteredPayrollRows.length} employees, Gross: $${payrollTotals.grossPay.toFixed(2)}). Tax/ACH excluded per scope.`,
      sql: `SELECT u.id, u.first_name, u.last_name, u.hourly_rate, l.name FROM users u JOIN locations l ON u.location_id = l.id;`,
    });
    triggerToast('Payroll CSV exported for accounting (Gross Pay Summary).');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Top Navigation & RBAC Role Switcher */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 font-bold text-lg shadow-inner">
                W
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg tracking-tight text-white">WhateverWorx</span>
                  <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">
                    Capstone Prototype
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Whatever Alternative Smoke Shops • 4 Retail Stores (TN/MS), Warehouse &amp; HR
                </p>
              </div>
            </div>
          </div>

          {/* Demo RBAC Role Switcher + API Console Toggle */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 px-2 hidden sm:inline font-medium">
                Demo Role:
              </span>
              {[
                { key: 'employee', label: 'Employee', name: 'Alex Rivera' },
                { key: 'manager', label: 'Manager', name: 'Jordan Vance' },
                { key: 'admin_hr', label: 'Admin / HR', name: 'Morgan Ellis' },
              ].map((tab) => {
                const isActive = activeRole === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => handleRoleSwitch(tab.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setShowConsole((prev) => !prev)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                showConsole
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                  : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>{showConsole ? 'Hide API & DB Console' : 'Show API & DB Console'}</span>
            </button>
          </div>
        </div>

        {/* Active Session Context Strip */}
        <div className="bg-slate-950/70 border-t border-slate-800/80 px-4 sm:px-6 lg:px-8 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Signed in as <strong className="text-white">{activeUser.fullName}</strong>
              </span>
              <span className="text-slate-600">|</span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-emerald-300 border border-slate-700">
                role: {activeUser.role}
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1 text-slate-300">
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
                {activeUser.locationName}
              </span>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>HTTPS / TLS • Express RBAC Middleware • PostgreSQL Isolated</span>
            </div>
          </div>
        </div>
      </header>

      {/* Toast Notification Banner */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md animate-fade-in">
          <div
            className={`px-4 py-3 rounded-xl shadow-lg border flex items-center gap-3 text-sm font-medium ${
              toast.type === 'error'
                ? 'bg-rose-950 text-rose-100 border-rose-700'
                : toast.type === 'info'
                ? 'bg-slate-900 text-slate-100 border-slate-700'
                : 'bg-emerald-950 text-emerald-100 border-emerald-700'
            }`}
          >
            {toast.type === 'error' ? (
              <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className={`grid grid-cols-1 ${showConsole ? 'xl:grid-cols-12' : ''} gap-6`}>
          {/* Left / Primary Role Workspace */}
          <div className={showConsole ? 'xl:col-span-8 space-y-6' : 'space-y-6'}>
            {/* ==================== 1. EMPLOYEE VIEW ==================== */}
            {activeRole === 'employee' && (
              <>
                {/* Time Clock Card */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
                        <Clock className="w-4 h-4" />
                        <span>Store Timeclock • {activeUser.locationName}</span>
                      </div>
                      <div className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 font-mono">
                        {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </div>
                      <p className="text-sm text-slate-500 mt-1">
                        {now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                          activePunchId
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            activePunchId ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'
                          }`}
                        />
                        {activePunchId ? `Clocked In at ${clockInTimeStr}` : 'Status: Off Shift'}
                      </span>

                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={handleClockIn}
                          disabled={Boolean(activePunchId)}
                          className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                            activePunchId
                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                          }`}
                        >
                          <LogIn className="w-4 h-4" />
                          <span>Clock In</span>
                        </button>
                        <button
                          onClick={handleClockOut}
                          disabled={!activePunchId}
                          className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all ${
                            !activePunchId
                              ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                              : 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm'
                          }`}
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Clock Out</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* RBAC Data Minimization Note */}
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-slate-400" />
                      RBAC Field Minimization: Base hourly rate and cross-store schedules are omitted from <code className="text-slate-700">employee</code> API responses.
                    </span>
                  </div>
                </section>

                {/* Upcoming Shifts Table */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-indigo-600" />
                      <h2 className="font-semibold text-slate-900">Upcoming Shifts (Store 1 - Highland, TN)</h2>
                    </div>
                    <span className="text-xs text-slate-500">Week of Dec 7, 2026</span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {shifts
                      .filter((s) => s.userId === activeUser.id)
                      .map((shift) => {
                        const existingSwap = swaps.find((sw) => sw.shiftId === shift.id && sw.status === 'pending');
                        return (
                          <div
                            key={shift.id}
                            className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-slate-50/80 transition-colors"
                          >
                            <div>
                              <div className="font-medium text-sm text-slate-900">
                                {shift.day}, {shift.date} •{' '}
                                <span className="text-indigo-700 font-semibold">
                                  {shift.startTime} – {shift.endTime}
                                </span>
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                Location: Store 1 - Highland (TN) • Shift #{shift.id}
                              </div>
                            </div>

                            <div>
                              {existingSwap ? (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 text-xs font-medium">
                                  <ArrowLeftRight className="w-3.5 h-3.5" />
                                  Swap Pending ({existingSwap.targetName})
                                </span>
                              ) : (
                                <button
                                  onClick={() => setSwapModalShift(shift)}
                                  className="px-3 py-1.5 rounded-lg border border-slate-300 hover:border-indigo-400 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-xs font-semibold transition-all flex items-center gap-1.5"
                                >
                                  <ArrowLeftRight className="w-3.5 h-3.5" />
                                  <span>Request Swap</span>
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </section>

                {/* Required HR Training Checklist */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ClipboardCheck className="w-4 h-4 text-emerald-600" />
                      <h2 className="font-semibold text-slate-900">Required HR Onboarding &amp; Compliance Modules</h2>
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {training.filter((t) => t.status === 'Verified').length} of {training.length} Verified
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {training.map((mod) => (
                      <div key={mod.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                        <div className="max-w-xl">
                          <div className="font-medium text-sm text-slate-900">{mod.title}</div>
                          <p className="text-xs text-slate-500 mt-0.5">{mod.description}</p>
                        </div>

                        <div className="shrink-0">
                          {mod.status === 'Verified' ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Verified ({mod.completedAt})
                            </span>
                          ) : mod.status === 'Completed (Awaiting HR)' ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold">
                              Completed • Awaiting HR
                            </span>
                          ) : (
                            <button
                              onClick={() => handleCompleteTraining(mod.id)}
                              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-all"
                            >
                              Mark Completed
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* ==================== 2. MANAGER VIEW ==================== */}
            {activeRole === 'manager' && (
              <>
                {/* Manager Location Scope Header + RBAC Cross-Store Guard Demo */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold">
                        Manager Scope Locked
                      </span>
                      <span className="text-sm font-bold text-slate-900">Store 1 - Highland (TN)</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Express RBAC middleware restricts schedule edits, swap approvals, and punch corrections strictly to <code className="text-slate-700">location_id = 1</code>.
                    </p>
                  </div>

                  <button
                    onClick={handleTestUnauthorizedCrossStore}
                    className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Test Store 4 (MS) Access → 403</span>
                  </button>
                </section>

                {/* Pending Shift Swaps Queue */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ArrowLeftRight className="w-4 h-4 text-amber-600" />
                      <h2 className="font-semibold text-slate-900">Pending Shift Swaps Queue (Store 1)</h2>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold">
                      {swaps.filter((s) => s.status === 'pending').length} Pending
                    </span>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {swaps.length === 0 ? (
                      <div className="px-6 py-6 text-sm text-slate-500">No shift swap requests in queue.</div>
                    ) : (
                      swaps.map((swap) => (
                        <div
                          key={swap.id}
                          className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                        >
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              {swap.shiftSummary}
                            </div>
                            <div className="text-xs text-slate-600 mt-0.5">
                              Requested by <strong>{swap.requestingName}</strong> → Cover by{' '}
                              <strong className="text-indigo-700">{swap.targetName}</strong>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {swap.status === 'pending' ? (
                              <>
                                <button
                                  onClick={() => handleSwapDecision(swap.id, 'approved')}
                                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm transition-all"
                                >
                                  Approve Swap
                                </button>
                                <button
                                  onClick={() => handleSwapDecision(swap.id, 'denied')}
                                  className="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-all"
                                >
                                  Deny
                                </button>
                              </>
                            ) : (
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                                  swap.status === 'approved'
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                                }`}
                              >
                                {swap.status}
                              </span>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </section>

                {/* Store 1 Weekly Schedule Grid */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-indigo-600" />
                      <h2 className="font-semibold text-slate-900">Store 1 Weekly Schedule Grid (Updates Live on Swap Approval)</h2>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-3 px-4 font-semibold">Employee</th>
                          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                            <th key={d} className="py-3 px-3 font-semibold">{d}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {[
                          { id: 101, name: 'Alex Rivera' },
                          { id: 102, name: 'Sam Chen' },
                          { id: 201, name: 'Jordan Vance (Mgr)' },
                        ].map((staff) => (
                          <tr key={staff.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-4 font-semibold text-slate-900">{staff.name}</td>
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => {
                              const found = shifts.find((s) => s.userId === staff.id && s.day === day);
                              return (
                                <td key={day} className="py-3 px-3">
                                  {found ? (
                                    <span className="inline-block px-2 py-1 rounded bg-indigo-50 text-indigo-700 border border-indigo-100 font-medium whitespace-nowrap">
                                      {found.startTime.replace(':00 ', '')}–{found.endTime.replace(':00 ', '')}
                                    </span>
                                  ) : (
                                    <span className="text-slate-300">—</span>
                                  )}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Audited Timecard Punch Editor + Immutable Audit Log */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <History className="w-4 h-4 text-emerald-600" />
                      <h2 className="font-semibold text-slate-900">Timecard Punch Editor (Writes to <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">punch_audit_logs</code>)</h2>
                    </div>
                  </div>

                  <form onSubmit={handleSaveAuditedPunch} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Select Punch Record</label>
                      <select
                        value={selectedPunchId}
                        onChange={(e) => handleSelectPunchForEdit(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800"
                      >
                        {punches.map((p) => (
                          <option key={p.id} value={p.id}>
                            #{p.id} • {p.employeeName} ({p.date})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Clock In</label>
                      <input
                        type="time"
                        value={editClockIn}
                        onChange={(e) => setEditClockIn(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">Clock Out</label>
                      <input
                        type="time"
                        value={editClockOut}
                        onChange={(e) => setEditClockOut(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-800"
                      />
                    </div>

                    <div className="sm:col-span-4">
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Mandatory Audit Reason <span className="text-rose-600">*</span>
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={editReason}
                          onChange={(e) => setEditReason(e.target.value)}
                          placeholder="e.g., Associate forgot clock-out; verified closing POS camera timestamp."
                          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shrink-0 transition-all"
                        >
                          Save &amp; Log Audit Entry
                        </button>
                      </div>
                      {editError && (
                        <p className="text-xs text-rose-600 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {editError}
                        </p>
                      )}
                    </div>
                  </form>

                  {/* Immutable Audit Trail Table */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                      Immutable Punch Audit Trail (punch_audit_logs)
                    </h3>
                    <div className="overflow-x-auto border border-slate-200 rounded-xl">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <tr>
                            <th className="py-2.5 px-3 font-semibold">Punch</th>
                            <th className="py-2.5 px-3 font-semibold">Before → After</th>
                            <th className="py-2.5 px-3 font-semibold">Reason &amp; Editor</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {auditLogs.map((log) => (
                            <tr key={log.id} className="bg-white">
                              <td className="py-2.5 px-3 font-mono font-semibold text-slate-700">
                                #{log.punchId} ({log.employeeName})
                              </td>
                              <td className="py-2.5 px-3 font-mono text-[11px]">
                                <span className="text-rose-600 line-through block">{log.oldRange}</span>
                                <span className="text-emerald-700 font-semibold">{log.newRange}</span>
                              </td>
                              <td className="py-2.5 px-3">
                                <div className="text-slate-800 font-medium">{log.reason}</div>
                                <div className="text-[11px] text-slate-400">
                                  By {log.changedBy} • {log.changedAt}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* ==================== 3. ADMIN / HR VIEW ==================== */}
            {activeRole === 'admin_hr' && (
              <>
                {/* Scope Boundary Banner */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                        Project Scope Boundary: Gross Pay &amp; Accounting Export Only
                      </h3>
                      <p className="text-xs text-amber-800 mt-0.5">
                        Calculates regular hours (≤ 40h), 1.5x overtime (&gt; 40h), and gross pay across TN &amp; MS sites. Automated tax withholding/filing and ACH bank transfers are intentionally excluded.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Multi-Site Payroll Summary Card */}
                <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-slate-900 text-base">
                        Multi-Location Payroll Summary • Nov 30 – Dec 6, 2026
                      </h2>
                      <p className="text-xs text-slate-500">
                        Consolidated relational query across 4 retail stores (TN/MS), Central Warehouse, and HR
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={siteFilter}
                        onChange={(e) => setSiteFilter(e.target.value)}
                        className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
                      >
                        <option value="ALL">All Locations (4 Stores + Warehouse + HR)</option>
                        {LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.id}>
                            {loc.name} ({loc.state})
                          </option>
                        ))}
                      </select>

                      <button
                        onClick={handleExportCsv}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-all"
                      >
                        <FileSpreadsheet className="w-4 h-4" />
                        <span>Export Payroll CSV</span>
                      </button>

                      <button
                        onClick={() => setShowPrintSummary(true)}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-all"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Print / PDF Summary</span>
                      </button>
                    </div>
                  </div>

                  {/* Payroll Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-3 px-4 font-semibold">Employee</th>
                          <th className="py-3 px-4 font-semibold">Location</th>
                          <th className="py-3 px-3 font-semibold text-right">Reg Hrs</th>
                          <th className="py-3 px-3 font-semibold text-right">OT Hrs (1.5x)</th>
                          <th className="py-3 px-3 font-semibold text-right">Base Rate</th>
                          <th className="py-3 px-4 font-semibold text-right">Gross Pay</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredPayrollRows.map((row) => (
                          <tr key={row.id} className="hover:bg-slate-50/80">
                            <td className="py-3 px-4 font-semibold text-slate-900">{row.name}</td>
                            <td className="py-3 px-4 text-slate-600">{row.locationLabel}</td>
                            <td className="py-3 px-3 text-right font-mono">{row.regHours.toFixed(2)}</td>
                            <td className="py-3 px-3 text-right font-mono">
                              {row.otHours > 0 ? (
                                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-semibold">
                                  {row.otHours.toFixed(2)}
                                </span>
                              ) : (
                                '0.00'
                              )}
                            </td>
                            <td className="py-3 px-3 text-right font-mono">${row.hourlyRate.toFixed(2)}/hr</td>
                            <td className="py-3 px-4 text-right font-mono font-bold text-slate-900">
                              ${row.grossPay.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-slate-900 text-white font-semibold">
                          <td colSpan={2} className="py-3 px-4">
                            Pay Period Totals ({filteredPayrollRows.length} Active Staff)
                          </td>
                          <td className="py-3 px-3 text-right font-mono">{payrollTotals.regHours.toFixed(2)}</td>
                          <td className="py-3 px-3 text-right font-mono text-amber-300">
                            {payrollTotals.otHours.toFixed(2)}
                          </td>
                          <td className="py-3 px-3 text-right text-slate-400">—</td>
                          <td className="py-3 px-4 text-right font-mono text-emerald-300 text-sm">
                            ${payrollTotals.grossPay.toFixed(2)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </section>

                {/* Cross-Location Training Compliance & Audit Oversight */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                    <h3 className="font-semibold text-sm text-slate-900 flex items-center gap-2 mb-3">
                      <ClipboardCheck className="w-4 h-4 text-emerald-600" />
                      <span>Cross-Site Training Compliance (TN &amp; MS)</span>
                    </h3>
                    <div className="space-y-2.5 text-xs">
                      {[
                        { site: 'Store 1 - Highland (TN)', rate: '92% Verified', badge: 'bg-emerald-50 text-emerald-700' },
                        { site: 'Store 2 - Midtown (TN)', rate: '100% Verified', badge: 'bg-emerald-50 text-emerald-700' },
                        { site: 'Store 3 - Germantown Pkwy (TN)', rate: '100% Verified', badge: 'bg-emerald-50 text-emerald-700' },
                        { site: 'Store 4 - Southaven (MS)', rate: '88% Verified', badge: 'bg-amber-50 text-amber-700' },
                        { site: 'Central Warehouse (TN)', rate: '100% Verified', badge: 'bg-emerald-50 text-emerald-700' },
                      ].map((item) => (
                        <div key={item.site} className="flex items-center justify-between py-1.5 border-b border-slate-100 last:border-0">
                          <span className="font-medium text-slate-700">{item.site}</span>
                          <span className={`px-2.5 py-0.5 rounded-full font-semibold ${item.badge}`}>{item.rate}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
                    <h3 className="font-semibold text-sm text-slate-900 flex items-center gap-2 mb-3">
                      <History className="w-4 h-4 text-indigo-600" />
                      <span>Company-Wide Punch Audit Log ({auditLogs.length} Entries)</span>
                    </h3>
                    <div className="space-y-2.5 text-xs">
                      {auditLogs.map((log) => (
                        <div key={log.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                          <div className="font-semibold text-slate-900">
                            Punch #{log.punchId} • {log.employeeName}
                          </div>
                          <div className="text-slate-600 mt-0.5">{log.reason}</div>
                          <div className="text-[11px] text-slate-400 mt-1">
                            {log.changedBy} • {log.changedAt}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Right Panel: Live Node.js/Express API & PostgreSQL Console */}
          {showConsole && (
            <aside className="xl:col-span-4 space-y-4">
              <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-md overflow-hidden sticky top-28">
                <div className="px-4 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-indigo-400" />
                    <span className="font-semibold text-xs tracking-wide uppercase text-slate-200">
                      Live Three-Tier API &amp; DB Inspector
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400">Express + PostgreSQL</span>
                </div>

                <div className="p-4 space-y-3 max-h-[620px] overflow-y-auto">
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    Every click in the React presentation tier dispatches an authenticated REST call through Express RBAC middleware to PostgreSQL:
                  </p>

                  {apiLogs.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 font-mono text-[11px]">
                          <span className="px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                            {entry.method}
                          </span>
                          <span className="text-slate-200 truncate max-w-[165px]">{entry.endpoint}</span>
                        </div>

                        <span
                          className={`px-2 py-0.5 rounded font-mono text-[11px] font-bold ${
                            entry.status >= 400
                              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          }`}
                        >
                          {entry.status}
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-300 leading-snug">{entry.summary}</p>

                      <div className="bg-slate-900 rounded-lg p-2 border border-slate-800/80 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                        <div className="flex items-center gap-1 text-slate-500 mb-0.5">
                          <Database className="w-3 h-3" />
                          <span>PostgreSQL Query ({entry.timestamp})</span>
                        </div>
                        <code>{entry.sql}</code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          )}
        </div>
      </main>

      {/* Shift Swap Request Modal (Employee View) */}
      {swapModalShift && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Request Shift Swap</h3>
              <button
                onClick={() => setSwapModalShift(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div className="font-semibold text-slate-800">
                {swapModalShift.day}, {swapModalShift.date} • {swapModalShift.startTime} – {swapModalShift.endTime}
              </div>
              <div className="text-slate-500 mt-0.5">Store 1 - Highland (TN)</div>
            </div>

            <form onSubmit={handleCreateSwapRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Select Eligible Store 1 Coworker
                </label>
                <select
                  value={swapTargetId}
                  onChange={(e) => setSwapTargetId(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-800"
                >
                  <option value={102}>Sam Chen (Store 1 - Highland)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSwapModalShift(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
                >
                  Submit Swap Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Print / PDF Payroll Summary Modal (Admin/HR View) */}
      {showPrintSummary && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-bold text-slate-900">
                  WhateverWorx • Printable Accounting Payroll Summary
                </h3>
                <p className="text-xs text-slate-500">
                  Pay Period: Nov 30 – Dec 6, 2026 • Generated by Morgan Ellis (Admin/HR)
                </p>
              </div>
              <button
                onClick={() => setShowPrintSummary(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <strong>Accounting Notice:</strong> Gross wages include regular hours (≤ 40.00/wk) and overtime at 1.5x base rate (&gt; 40.00/wk). Tax withholdings and ACH direct deposit disbursements are processed separately by Accounting.
            </div>

            <div className="max-h-64 overflow-y-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="py-2 px-3">Employee</th>
                    <th className="py-2 px-3">Site</th>
                    <th className="py-2 px-3 text-right">Reg / OT</th>
                    <th className="py-2 px-3 text-right">Gross Pay</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPayrollRows.map((r) => (
                    <tr key={r.id}>
                      <td className="py-2 px-3 font-medium">{r.name}</td>
                      <td className="py-2 px-3 text-slate-500">{r.locationLabel}</td>
                      <td className="py-2 px-3 text-right font-mono">
                        {r.regHours.toFixed(1)}h / {r.otHours.toFixed(1)}h
                      </td>
                      <td className="py-2 px-3 text-right font-mono font-semibold">
                        ${r.grossPay.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-bold text-slate-900">
                Total Period Gross Pay: ${payrollTotals.grossPay.toFixed(2)}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowPrintSummary(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700"
                >
                  Close
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}