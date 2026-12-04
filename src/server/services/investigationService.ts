import crypto from 'node:crypto';
import type {
  BankRole,
  FraudReportRecord,
  FraudReportStatus,
  FraudReportType,
  InvestigationCaseRecord,
  InvestigationNoteRecord,
  InvestigationStatus,
} from '../../shared/types';
import type { FinomalDatabase } from '../db';

export class InvestigationService {
  constructor(private readonly db: FinomalDatabase) {}

  submitFraudReport(input: {
    reporterUid: string;
    reporterEmail: string;
    suspectUpiId: string;
    fraudType: FraudReportType;
    description: string;
    amountLost?: number;
  }): FraudReportRecord {
    const now = new Date().toISOString();
    const report: FraudReportRecord = {
      reportId: `rep_${crypto.randomUUID().slice(0, 12)}`,
      reporterUid: input.reporterUid,
      reporterEmail: input.reporterEmail,
      suspectUpiId: input.suspectUpiId.trim().toLowerCase(),
      fraudType: input.fraudType,
      description: input.description.trim(),
      amountLost: input.amountLost,
      status: 'submitted',
      createdAt: now,
      updatedAt: now,
    };

    this.db.createFraudReport(report);

    // Increment shared beneficiary intel signal conservatively as unverified report
    const existingIntel = this.db.getBeneficiaryIntel(report.suspectUpiId);
    const nextReports = (existingIntel?.reportCount ?? 0) + 1;
    const nextScore = Math.min(95, Math.max(existingIntel?.riskScore ?? 32, 30 + nextReports * 5));
    const nextTier =
      nextScore >= 75 ? 'CRITICAL' : nextScore >= 50 ? 'HIGH' : nextScore >= 25 ? 'MEDIUM' : 'LOW';

    this.db.upsertBeneficiaryIntel({
      upiId: report.suspectUpiId,
      label: existingIntel?.label ?? `Reported Handle (${report.suspectUpiId.split('@')[0]})`,
      riskTier: nextTier,
      riskScore: nextScore,
      reportCountDelta: 1,
      verifiedMerchant: false,
      summary: `${nextReports} consumer fraud report(s) submitted; pending bank triage.`,
      tags: [...new Set([...(existingIntel?.tags ?? []), input.fraudType])],
    });

    this.db.recordEcosystemAudit({
      actorUid: input.reporterUid,
      actorRole: 'consumer',
      action: 'SUBMIT_FRAUD_REPORT',
      targetType: 'fraud_report',
      targetId: report.reportId,
      summary: `Submitted ${report.fraudType} report for ${report.suspectUpiId}`,
    });

    return report;
  }

  triageFraudReport(input: {
    reportId: string;
    actorUid: string;
    actorRole: BankRole;
    status: FraudReportStatus;
    resolutionSummary?: string;
  }): FraudReportRecord | null {
    const updated = this.db.updateFraudReportStatus({
      reportId: input.reportId,
      status: input.status,
      assignedToUid: input.actorUid,
      resolutionSummary: input.resolutionSummary,
    });
    if (!updated) return null;

    if (input.status === 'confirmed_fraud') {
      const existingIntel = this.db.getBeneficiaryIntel(updated.suspectUpiId);
      this.db.upsertBeneficiaryIntel({
        upiId: updated.suspectUpiId,
        label: existingIntel?.label ?? `Confirmed Fraud (${updated.suspectUpiId})`,
        riskTier: 'CRITICAL',
        riskScore: Math.max(88, existingIntel?.riskScore ?? 88),
        verifiedMerchant: false,
        summary: `Confirmed fraud by bank investigator (${input.resolutionSummary || 'triage confirmed'}).`,
      });
    }

    this.db.recordEcosystemAudit({
      actorUid: input.actorUid,
      actorRole: input.actorRole,
      action: 'UPDATE_FRAUD_REPORT',
      targetType: 'fraud_report',
      targetId: input.reportId,
      summary: `Updated report status to ${input.status}`,
    });

    return updated;
  }

  createCase(input: {
    title: string;
    targetUpiId: string;
    severity: 'MEDIUM' | 'HIGH' | 'CRITICAL';
    createdByUid: string;
    actorRole: BankRole;
    assignedToUid?: string;
    assignedToEmail?: string;
    linkedEventId?: string;
    linkedReportId?: string;
    findingsSummary?: string;
  }): InvestigationCaseRecord {
    const now = new Date().toISOString();
    const record: InvestigationCaseRecord = {
      caseId: `case_${crypto.randomUUID().slice(0, 12)}`,
      title: input.title.trim(),
      targetUpiId: input.targetUpiId.trim().toLowerCase(),
      severity: input.severity,
      status: 'open',
      createdByUid: input.createdByUid,
      assignedToUid: input.assignedToUid,
      assignedToEmail: input.assignedToEmail,
      linkedEventId: input.linkedEventId,
      linkedReportId: input.linkedReportId,
      findingsSummary: input.findingsSummary,
      createdAt: now,
      updatedAt: now,
    };

    this.db.createInvestigationCase(record);
    if (input.linkedEventId) {
      this.db.updateMonitoringTriage(input.linkedEventId, 'escalated');
    }

    this.db.recordEcosystemAudit({
      actorUid: input.createdByUid,
      actorRole: input.actorRole,
      action: 'CREATE_INVESTIGATION_CASE',
      targetType: 'investigation_case',
      targetId: record.caseId,
      summary: `Opened ${record.severity} case for ${record.targetUpiId}`,
    });

    return record;
  }

  updateCase(input: {
    caseId: string;
    actorUid: string;
    actorRole: BankRole;
    status?: InvestigationStatus;
    severity?: 'MEDIUM' | 'HIGH' | 'CRITICAL';
    assignedToUid?: string;
    assignedToEmail?: string;
    findingsSummary?: string;
  }): InvestigationCaseRecord | null {
    const updated = this.db.updateInvestigationCase(input);
    if (!updated) return null;

    this.db.recordEcosystemAudit({
      actorUid: input.actorUid,
      actorRole: input.actorRole,
      action: 'UPDATE_INVESTIGATION_CASE',
      targetType: 'investigation_case',
      targetId: input.caseId,
      summary: `Updated case (status=${updated.status}, assigned=${updated.assignedToEmail || 'unassigned'})`,
    });

    return updated;
  }

  addFindingNote(input: {
    caseId: string;
    authorUid: string;
    authorEmail: string;
    actorRole: BankRole;
    content: string;
  }): InvestigationNoteRecord {
    const note: InvestigationNoteRecord = {
      noteId: `note_${crypto.randomUUID().slice(0, 12)}`,
      caseId: input.caseId,
      authorUid: input.authorUid,
      authorEmail: input.authorEmail,
      content: input.content.trim(),
      createdAt: new Date().toISOString(),
    };

    this.db.addInvestigationNote(note);
    this.db.recordEcosystemAudit({
      actorUid: input.authorUid,
      actorRole: input.actorRole,
      action: 'ADD_INVESTIGATION_NOTE',
      targetType: 'investigation_case',
      targetId: input.caseId,
      summary: `Recorded investigation finding note (${note.noteId})`,
    });

    return note;
  }
}
