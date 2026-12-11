import React, { useEffect } from 'react';
import { User } from 'firebase/auth';
import {
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Loader2,
  LogOut,
  RefreshCw,
  UploadCloud,
  X,
} from 'lucide-react';
import { DriveWorkspaceOverview } from '../services/googleDriveBookings';
import {
  BookingSubmissionRecord,
  MonthOrganizationMode,
  resolveBookingMonthInfo,
} from '../utils/bookingRecords';

export function GoogleSignInButton({
  onClick,
  disabled,
  label = 'Sign in with Google',
}: {
  onClick: () => void;
  disabled?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="gsi-material-button"
    >
      <div className="gsi-material-button-state" />
      <div className="gsi-material-button-content-wrapper">
        <div className="gsi-material-button-icon">
          <svg
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            style={{ display: 'block' }}
            aria-hidden="true"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
            />
            <path fill="none" d="M0 0h48v48H0z" />
          </svg>
        </div>
        <span className="gsi-material-button-contents">{label}</span>
        <span style={{ display: 'none' }}>{label}</span>
      </div>
    </button>
  );
}

interface DriveSyncConfirmModalProps {
  records: BookingSubmissionRecord[];
  organizationMode: MonthOrganizationMode;
  isSyncing: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DriveSyncConfirmModal({
  records,
  organizationMode,
  isSyncing,
  onConfirm,
  onCancel,
}: DriveSyncConfirmModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSyncing) {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSyncing, onCancel]);

  if (records.length === 0) return null;

  const targetMonths = Array.from(
    new Map(
      records.map((r) => {
        const info = resolveBookingMonthInfo(r, organizationMode);
        return [info.monthKey, info];
      })
    ).values()
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drive-confirm-modal-title"
      onClick={() => {
        if (!isSyncing) onCancel();
      }}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto violin-surface border border-[#E29B4B]/45 rounded-xl p-6 sm:p-7 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#C87D32]/25">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#E29B4B] font-semibold mb-1">
              Confirm Google Drive Update
            </p>
            <h3
              id="drive-confirm-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5]"
            >
              Save Booking Request{records.length === 1 ? '' : 's'} to Google Drive?
            </h3>
          </div>
          <button
            type="button"
            disabled={isSyncing}
            onClick={onCancel}
            aria-label="Cancel Google Drive save"
            className="p-1.5 rounded-md text-[#B8ACA2] hover:text-[#FAF8F5] hover:bg-[#1A130F] transition-colors disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-xs sm:text-sm text-[#C9BEB4] leading-relaxed">
          <p>
            This will create or update the following folder structure and monthly Google Spreadsheet
            {targetMonths.length === 1 ? '' : 's'} in your Google Drive:
          </p>

          <div className="bg-[#090707] border border-[#C87D32]/25 rounded-lg p-4 space-y-2.5 text-xs">
            <div className="flex items-center gap-2 text-[#E29B4B] font-semibold">
              <FolderOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Root Folder: Booking Requests</span>
            </div>
            {targetMonths.map((m) => (
              <div key={m.monthKey} className="pl-5 border-l border-[#C87D32]/25 space-y-1">
                <p className="text-[#FAF8F5] font-medium">
                  Subfolder: <span className="text-[#E29B4B]">{m.folderName}</span>
                </p>
                <p className="text-[#B8ACA2] flex items-center gap-1.5">
                  <FileSpreadsheet className="w-3.5 h-3.5 text-[#E29B4B] shrink-0" aria-hidden="true" />
                  <span>Monthly Spreadsheet: {m.spreadsheetName}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#090707] border border-[#C87D32]/20 rounded-lg p-4">
            <p className="text-xs uppercase tracking-wider text-[#E29B4B] font-semibold mb-2">
              {records.length} Request{records.length === 1 ? '' : 's'} to Save &amp; Append
            </p>
            <ul className="space-y-1.5 text-xs text-[#FAF8F5]/90 max-h-40 overflow-y-auto">
              {records.map((rec) => (
                <li key={rec.refCode} className="flex items-center justify-between gap-2">
                  <span className="truncate">
                    <strong>{rec.refCode}</strong> — {rec.fullName} ({rec.ensembleLabel})
                  </span>
                  <span className="text-[#B8ACA2] tabular-nums shrink-0">{rec.eventDate}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#C87D32]/20 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            disabled={isSyncing}
            onClick={onCancel}
            className="px-4 py-2 text-xs font-medium text-[#C9BEB4] bg-[#1A130F] hover:bg-[#251B16] border border-[#C87D32]/30 rounded-md disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isSyncing}
            onClick={onConfirm}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors disabled:opacity-60"
          >
            {isSyncing ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                Saving to Google Drive...
              </>
            ) : (
              <>
                <UploadCloud className="w-3.5 h-3.5" aria-hidden="true" />
                Confirm &amp; Save to Google Drive
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

interface GoogleDriveSyncPanelProps {
  user: User | null;
  needsAuth: boolean;
  isLoggingIn: boolean;
  authError: string | null;
  syncError: string | null;
  isSyncing: boolean;
  isLoadingOverview: boolean;
  organizationMode: MonthOrganizationMode;
  onChangeOrganizationMode: (mode: MonthOrganizationMode) => void;
  submissions: BookingSubmissionRecord[];
  driveOverview: DriveWorkspaceOverview | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onRefreshOverview: () => void;
  onRequestSync: (records: BookingSubmissionRecord[]) => void;
}

export function GoogleDriveSyncPanel({
  user,
  needsAuth,
  isLoggingIn,
  authError,
  syncError,
  isSyncing,
  isLoadingOverview,
  organizationMode,
  onChangeOrganizationMode,
  submissions,
  driveOverview,
  onSignIn,
  onSignOut,
  onRefreshOverview,
  onRequestSync,
}: GoogleDriveSyncPanelProps) {
  const pendingRecords = submissions.filter((s) => !s.driveSync);

  // Group submitted records by calendar month
  const groupedByMonth = new Map<
    string,
    {
      monthKey: string;
      folderName: string;
      spreadsheetName: string;
      records: BookingSubmissionRecord[];
    }
  >();

  for (const rec of submissions) {
    const info = resolveBookingMonthInfo(rec, organizationMode);
    const group = groupedByMonth.get(info.monthKey) || {
      monthKey: info.monthKey,
      folderName: info.folderName,
      spreadsheetName: info.spreadsheetName,
      records: [],
    };
    group.records.push(rec);
    groupedByMonth.set(info.monthKey, group);
  }

  const monthGroups = Array.from(groupedByMonth.values()).sort((a, b) =>
    b.monthKey.localeCompare(a.monthKey)
  );

  return (
    <div className="mt-8 bg-[#0E0A08] border border-[#C87D32]/30 rounded-xl p-6 sm:p-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#C87D32]/20">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#E29B4B] font-semibold mb-1">
            Google Drive Booking Archive &amp; Monthly Spreadsheets
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FAF8F5]">
            Organize Requests by Calendar Month in Google Drive
          </h3>
          <p className="text-xs sm:text-sm text-[#B8ACA2] mt-1.5 max-w-2xl leading-relaxed">
            Every submitted musician request is saved into a root <strong className="text-[#FAF8F5]">Booking Requests</strong>{' '}
            folder inside Google Drive, organized into monthly subfolders, and added as a row to its own dedicated{' '}
            <strong className="text-[#FAF8F5]">monthly Google Spreadsheet</strong> (one spreadsheet created per calendar
            month).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {needsAuth ? (
            <GoogleSignInButton
              onClick={onSignIn}
              disabled={isLoggingIn}
              label={isLoggingIn ? 'Signing in...' : 'Sign in with Google'}
            />
          ) : (
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="px-3 py-2 rounded-md bg-[#090707] border border-[#C87D32]/25 text-xs text-[#C9BEB4]">
                Connected: <strong className="text-[#FAF8F5]">{user?.email || 'Google Account'}</strong>
              </div>
              <button
                type="button"
                onClick={onRefreshOverview}
                disabled={isLoadingOverview}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FAF8F5] bg-[#1A130F] hover:bg-[#251B16] border border-[#C87D32]/30 rounded-md disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 text-[#E29B4B] ${isLoadingOverview ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                Refresh Drive
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#B8ACA2] hover:text-[#FAF8F5] bg-[#090707] border border-[#C87D32]/20 rounded-md"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {(authError || syncError) && (
        <div className="mt-4 p-3.5 rounded-lg bg-[#1D1010] border border-[#DC2626]/60 text-xs text-[#FCA5A5]">
          {authError || syncError}
        </div>
      )}

      {/* Month Organization Controls & Pending Queue */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#B8ACA2]">Organize monthly folders &amp; spreadsheets by:</span>
          <div className="inline-flex rounded-md border border-[#C87D32]/30 overflow-hidden bg-[#090707]">
            <button
              type="button"
              onClick={() => onChangeOrganizationMode('submission')}
              className={`px-3 py-1.5 font-medium transition-colors ${
                organizationMode === 'submission'
                  ? 'bg-[#B91C1C] text-white'
                  : 'text-[#C9BEB4] hover:text-[#FAF8F5]'
              }`}
            >
              Submission Month
            </button>
            <button
              type="button"
              onClick={() => onChangeOrganizationMode('event')}
              className={`px-3 py-1.5 font-medium transition-colors ${
                organizationMode === 'event'
                  ? 'bg-[#B91C1C] text-white'
                  : 'text-[#C9BEB4] hover:text-[#FAF8F5]'
              }`}
            >
              Event Month
            </button>
          </div>
        </div>

        {!needsAuth && pendingRecords.length > 0 && (
          <button
            type="button"
            disabled={isSyncing}
            onClick={() => onRequestSync(pendingRecords)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded-md transition-colors disabled:opacity-60 self-start sm:self-auto"
          >
            <UploadCloud className="w-3.5 h-3.5" aria-hidden="true" />
            Sync {pendingRecords.length} Pending Request{pendingRecords.length === 1 ? '' : 's'} to Google Drive
          </button>
        )}
      </div>

      {/* Live Google Drive Folders & Monthly Spreadsheets */}
      {!needsAuth && (
        <div className="mt-5 bg-[#090707] border border-[#C87D32]/25 rounded-lg p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E29B4B]">
              <FolderOpen className="w-4 h-4" aria-hidden="true" />
              <span>Google Drive · Booking Requests Folder</span>
            </div>
            {driveOverview && (
              <a
                href={driveOverview.rootFolderUrl}
                target="_top"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E29B4B] hover:text-[#FAF8F5] underline underline-offset-2"
              >
                Open “Booking Requests” in Google Drive
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {isLoadingOverview ? (
            <p className="text-xs text-[#B8ACA2] flex items-center gap-2 py-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#E29B4B]" aria-hidden="true" />
              Loading monthly folders &amp; spreadsheets from Google Drive...
            </p>
          ) : driveOverview && driveOverview.months.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {driveOverview.months.map((m) => (
                <div
                  key={m.monthFolderId}
                  className="bg-[#120D0A] border border-[#C87D32]/20 rounded-lg p-3.5 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={m.monthFolderUrl}
                      target="_top"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FAF8F5] hover:text-[#E29B4B]"
                    >
                      <FolderOpen className="w-4 h-4 text-[#E29B4B] shrink-0" aria-hidden="true" />
                      <span>{m.monthFolderName}</span>
                    </a>
                    <span className="text-[13px] text-[#B8ACA2] tabular-nums shrink-0">
                      {m.documentCount} {m.documentCount === 1 ? 'form' : 'forms'}
                    </span>
                  </div>

                  {m.spreadsheet ? (
                    <a
                      href={m.spreadsheet.url}
                      target="_top"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded bg-[#090707] border border-[#C87D32]/25 hover:border-[#E29B4B] text-xs text-[#C9BEB4] hover:text-[#FAF8F5]"
                    >
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <FileSpreadsheet className="w-3.5 h-3.5 text-[#E29B4B] shrink-0" aria-hidden="true" />
                        <span className="truncate">{m.spreadsheet.name}</span>
                      </span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="text-[13px] text-[#8E8278]">Monthly spreadsheet created on first synced booking</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#B8ACA2]">
              No monthly folders yet. Submit or sync a booking request to automatically create the{' '}
              <strong className="text-[#FAF8F5]">Booking Requests</strong> folder, monthly subfolder, and monthly
              Google Spreadsheet.
            </p>
          )}
        </div>
      )}

      {/* Local Submitted Requests Grouped by Month */}
      {monthGroups.length > 0 && (
        <div className="mt-5 space-y-4">
          {monthGroups.map((group) => {
            const groupUnsynced = group.records.filter((r) => !r.driveSync);
            return (
              <div
                key={group.monthKey}
                className="bg-[#090707] border border-[#C87D32]/20 rounded-lg p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#FAF8F5]">
                      Booking Requests / <span className="text-[#E29B4B]">{group.folderName}</span>
                    </p>
                    <p className="text-[13px] text-[#B8ACA2]">
                      Spreadsheet: {group.spreadsheetName}
                    </p>
                  </div>

                  {!needsAuth && groupUnsynced.length > 0 && (
                    <button
                      type="button"
                      disabled={isSyncing}
                      onClick={() => onRequestSync(groupUnsynced)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#B91C1C] hover:bg-[#DC2626] rounded disabled:opacity-60"
                    >
                      <UploadCloud className="w-3.5 h-3.5" aria-hidden="true" />
                      Sync Month ({groupUnsynced.length})
                    </button>
                  )}
                </div>

                <div className="divide-y divide-[#C87D32]/10">
                  {group.records.map((rec) => (
                    <div
                      key={rec.refCode}
                      className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="text-[#FAF8F5] font-medium truncate">
                          {rec.refCode} · {rec.fullName} — {rec.ensembleLabel}
                        </p>
                        <p className="text-[13px] text-[#B8ACA2]">
                          Event Date: {rec.eventDate} · Est. ${rec.estimatedTotal.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {rec.driveSync ? (
                          <>
                            <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#E29B4B]">
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                              Synced
                            </span>
                            <a
                              href={rec.driveSync.spreadsheetUrl}
                              target="_top"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#1A130F] border border-[#C87D32]/25 text-[13px] text-[#FAF8F5] hover:border-[#E29B4B]"
                            >
                              <FileSpreadsheet className="w-3 h-3 text-[#E29B4B]" aria-hidden="true" />
                              Month Sheet
                            </a>
                            <a
                              href={rec.driveSync.documentUrl}
                              target="_top"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#1A130F] border border-[#C87D32]/25 text-[13px] text-[#FAF8F5] hover:border-[#E29B4B]"
                            >
                              <FileText className="w-3 h-3 text-[#E29B4B]" aria-hidden="true" />
                              Form Doc
                            </a>
                          </>
                        ) : needsAuth ? (
                          <span className="text-[13px] text-[#B8ACA2]">Sign in above to save to Google Drive</span>
                        ) : (
                          <button
                            type="button"
                            disabled={isSyncing}
                            onClick={() => onRequestSync([rec])}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#1D120E] border border-[#C87D32]/40 text-[13px] font-medium text-[#E29B4B] hover:text-[#FAF8F5] disabled:opacity-60"
                          >
                            <UploadCloud className="w-3 h-3" aria-hidden="true" />
                            Save to Drive
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
