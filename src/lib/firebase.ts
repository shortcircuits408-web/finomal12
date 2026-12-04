import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  BankRole,
  BankUserRecord,
  BeneficiaryIntelRecord,
  CheckSource,
  FraudReportRecord,
  FraudReportStatus,
  FraudReportType,
  InvestigationCaseRecord,
  InvestigationNoteRecord,
  InvestigationStatus,
  Language,
  MonitoringEventRecord,
  MonitoringTriageStatus,
  RiskCategory,
  RiskTier,
  UserDecision,
} from '../shared/types';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'shortcircuits408@gmail.com';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: Array<{
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }>;
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData.map((provider) => ({
          providerId: provider.providerId,
          displayName: provider.displayName,
          email: provider.email,
          photoUrl: provider.photoURL,
        })) ?? [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function testFirestoreConnection(): Promise<boolean> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration: client is offline.');
    }
    return false;
  }
}

export function subscribeToAuth(callback: (user: User | null) => void): Unsubscribe {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<User> {
  const cred = await signInWithPopup(auth, googleProvider);
  return cred.user;
}

export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

export async function getFreshIdToken(): Promise<string | null> {
  if (!auth.currentUser) return null;
  return auth.currentUser.getIdToken();
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned || `id_${Date.now()}`;
}

export interface ConsumerProfileDoc {
  uid: string;
  displayName: string;
  email: string;
  defaultUpiId?: string;
  consentShareFlaggedTx: boolean;
  preferredLanguage: Language;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export async function getOrCreateConsumerProfile(
  user: User,
  preferredLanguage: Language = 'en'
): Promise<ConsumerProfileDoc> {
  const uid = user.uid;
  const path = `consumerProfiles/${uid}`;
  const ref = doc(db, 'consumerProfiles', uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      return snap.data() as ConsumerProfileDoc;
    }

    const payload: Record<string, unknown> = {
      uid,
      displayName: (user.displayName || user.email?.split('@')[0] || 'FINOMAL User').slice(0, 100),
      email: (user.email || `${uid}@consumer.local`).slice(0, 160),
      consentShareFlaggedTx: false,
      preferredLanguage: preferredLanguage.slice(0, 10),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    return {
      uid,
      displayName: String(payload.displayName),
      email: String(payload.email),
      consentShareFlaggedTx: false,
      preferredLanguage,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function updateConsumerProfileDoc(
  uid: string,
  updates: {
    displayName: string;
    defaultUpiId?: string;
    consentShareFlaggedTx: boolean;
    preferredLanguage: Language;
  }
): Promise<void> {
  const path = `consumerProfiles/${uid}`;
  const ref = doc(db, 'consumerProfiles', uid);
  try {
    const payload: Record<string, unknown> = {
      displayName: updates.displayName.trim().slice(0, 100) || 'FINOMAL User',
      consentShareFlaggedTx: Boolean(updates.consentShareFlaggedTx),
      preferredLanguage: updates.preferredLanguage.slice(0, 10),
      updatedAt: serverTimestamp(),
    };
    if (updates.defaultUpiId && updates.defaultUpiId.trim().length >= 5) {
      payload.defaultUpiId = updates.defaultUpiId.trim().slice(0, 100);
    }
    await updateDoc(ref, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function mirrorConsumerTransactionToFirestore(input: {
  txId: string;
  ownerUid: string;
  requestId: string;
  upiId: string;
  displayName?: string | null;
  amount?: number | null;
  currency: string;
  note?: string | null;
  source: CheckSource;
  riskScore: number;
  riskTier: RiskTier;
  category: RiskCategory;
  decision: UserDecision;
  sharedWithBank: boolean;
  headline: string;
  reasonsSummary?: string;
}): Promise<void> {
  const txId = sanitizeId(input.txId);
  const path = `consumerTransactions/${txId}`;
  try {
    const docData: Record<string, unknown> = {
      txId,
      ownerUid: input.ownerUid,
      requestId: input.requestId.slice(0, 128),
      upiId: input.upiId.slice(0, 100),
      currency: input.currency.slice(0, 3),
      source: input.source,
      riskScore: Math.max(0, Math.min(100, Math.round(input.riskScore))),
      riskTier: input.riskTier,
      category: input.category,
      decision: input.decision,
      sharedWithBank: Boolean(input.sharedWithBank),
      headline: input.headline.slice(0, 200) || 'Risk Check Completed',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (input.displayName && input.displayName.trim()) {
      docData.displayName = input.displayName.trim().slice(0, 100);
    }
    if (typeof input.amount === 'number' && input.amount > 0 && input.amount <= 1_000_000) {
      docData.amount = input.amount;
    }
    if (input.note && input.note.trim()) {
      docData.note = input.note.trim().slice(0, 140);
    }
    if (input.reasonsSummary && input.reasonsSummary.trim()) {
      docData.reasonsSummary = input.reasonsSummary.trim().slice(0, 600);
    }

    await setDoc(doc(db, 'consumerTransactions', txId), docData);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function mirrorConsumerDecisionToFirestore(
  txId: string,
  decision: UserDecision
): Promise<void> {
  const safeId = sanitizeId(txId);
  const path = `consumerTransactions/${safeId}`;
  try {
    const ref = doc(db, 'consumerTransactions', safeId);
    const snap = await getDoc(ref);
    if (!snap.exists()) return;
    await updateDoc(ref, { decision, updatedAt: serverTimestamp() });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteConsumerTransactionsInFirestore(ownerUid: string): Promise<void> {
  const path = 'consumerTransactions';
  try {
    const q = query(collection(db, 'consumerTransactions'), where('ownerUid', '==', ownerUid), limit(50));
    const snap = await getDocs(q);
    await Promise.all(snap.docs.map((d) => deleteDoc(d.ref)));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function mirrorFraudReportToFirestore(report: FraudReportRecord): Promise<void> {
  const reportId = sanitizeId(report.reportId);
  const path = `fraudReports/${reportId}`;
  try {
    const docData: Record<string, unknown> = {
      reportId,
      reporterUid: report.reporterUid,
      reporterEmail: report.reporterEmail.slice(0, 160),
      suspectUpiId: report.suspectUpiId.slice(0, 100),
      fraudType: report.fraudType as FraudReportType,
      description: report.description.slice(0, 1000),
      status: report.status,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (typeof report.amountLost === 'number' && report.amountLost >= 0) {
      docData.amountLost = report.amountLost;
    }
    await setDoc(doc(db, 'fraudReports', reportId), docData);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function mirrorSharedMonitoringEventToFirestore(
  event: MonitoringEventRecord & { sourceUid: string }
): Promise<void> {
  const eventId = sanitizeId(event.eventId);
  const path = `sharedMonitoringEvents/${eventId}`;
  try {
    const docData: Record<string, unknown> = {
      eventId,
      sourceUid: event.sourceUid,
      channel: event.channel,
      consentGranted: Boolean(event.consentGranted),
      senderAccountRef: event.senderAccountRef.slice(0, 64),
      beneficiaryUpiId: event.beneficiaryUpiId.slice(0, 100),
      amount: Math.max(1, event.amount),
      currency: event.currency.slice(0, 3),
      riskScore: Math.max(0, Math.min(100, Math.round(event.riskScore))),
      riskTier: event.riskTier,
      category: event.category,
      ruleScore: event.ruleScore,
      beneficiaryScore: event.beneficiaryScore,
      behaviouralScore: event.behaviouralScore,
      networkScore: event.networkScore,
      topReason: event.topReason.slice(0, 240) || 'Automated Engine Evaluation',
      triageStatus: 'new' as MonitoringTriageStatus,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(doc(db, 'sharedMonitoringEvents', eventId), docData);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function fetchOwnBankRoleFromFirestore(user: User): Promise<BankRole | null> {
  if (user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL && user.emailVerified) {
    return 'admin';
  }
  const path = `bankUsers/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'bankUsers', user.uid));
    if (!snap.exists()) return null;
    const data = snap.data() as BankUserRecord;
    if (!data.active) return null;
    return data.role;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export async function syncBankUserToFirestore(userRecord: BankUserRecord): Promise<void> {
  const uid = sanitizeId(userRecord.uid);
  const path = `bankUsers/${uid}`;
  try {
    const ref = doc(db, 'bankUsers', uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        role: userRecord.role,
        department: userRecord.department.slice(0, 100),
        displayName: userRecord.displayName.slice(0, 100),
        active: Boolean(userRecord.active),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid,
        email: userRecord.email.slice(0, 160),
        displayName: userRecord.displayName.slice(0, 100),
        role: userRecord.role,
        department: userRecord.department.slice(0, 100),
        active: Boolean(userRecord.active),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function syncInvestigationCaseToFirestore(
  caseRecord: InvestigationCaseRecord
): Promise<void> {
  const caseId = sanitizeId(caseRecord.caseId);
  const path = `investigations/${caseId}`;
  try {
    const ref = doc(db, 'investigations', caseId);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const updates: Record<string, unknown> = {
        status: caseRecord.status as InvestigationStatus,
        severity: caseRecord.severity,
        updatedAt: serverTimestamp(),
      };
      if (caseRecord.assignedToUid) updates.assignedToUid = caseRecord.assignedToUid;
      if (caseRecord.assignedToEmail) updates.assignedToEmail = caseRecord.assignedToEmail;
      if (caseRecord.findingsSummary) updates.findingsSummary = caseRecord.findingsSummary;
      await updateDoc(ref, updates);
    } else {
      const docData: Record<string, unknown> = {
        caseId,
        title: caseRecord.title.slice(0, 160),
        targetUpiId: caseRecord.targetUpiId.slice(0, 100),
        severity: caseRecord.severity,
        status: 'open',
        createdByUid: caseRecord.createdByUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (caseRecord.assignedToUid) docData.assignedToUid = caseRecord.assignedToUid;
      if (caseRecord.assignedToEmail) docData.assignedToEmail = caseRecord.assignedToEmail;
      if (caseRecord.linkedEventId) docData.linkedEventId = caseRecord.linkedEventId;
      if (caseRecord.linkedReportId) docData.linkedReportId = caseRecord.linkedReportId;
      if (caseRecord.findingsSummary) docData.findingsSummary = caseRecord.findingsSummary;
      await setDoc(ref, docData);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function syncInvestigationNoteToFirestore(
  note: InvestigationNoteRecord
): Promise<void> {
  const caseId = sanitizeId(note.caseId);
  const noteId = sanitizeId(note.noteId);
  const path = `investigations/${caseId}/notes/${noteId}`;
  try {
    await setDoc(doc(db, 'investigations', caseId, 'notes', noteId), {
      noteId,
      caseId,
      authorUid: note.authorUid,
      authorEmail: note.authorEmail.slice(0, 160),
      content: note.content.slice(0, 1000),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function syncBeneficiaryIntelToFirestore(
  beneficiary: BeneficiaryIntelRecord,
  updatedByUid: string
): Promise<void> {
  const beneficiaryKey = sanitizeId(beneficiary.beneficiaryKey || beneficiary.upiId);
  const path = `beneficiaryIntel/${beneficiaryKey}`;
  try {
    const ref = doc(db, 'beneficiaryIntel', beneficiaryKey);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const updates: Record<string, unknown> = {
        riskTier: beneficiary.riskTier,
        riskScore: beneficiary.riskScore,
        reportCount: beneficiary.reportCount,
        verifiedMerchant: beneficiary.verifiedMerchant,
        summary: beneficiary.summary.slice(0, 400),
        updatedByUid,
        updatedAt: serverTimestamp(),
      };
      if (beneficiary.clusterId) updates.clusterId = beneficiary.clusterId.slice(0, 64);
      await updateDoc(ref, updates);
    } else {
      const docData: Record<string, unknown> = {
        beneficiaryKey,
        upiId: beneficiary.upiId.slice(0, 100),
        label: beneficiary.label.slice(0, 120),
        riskTier: beneficiary.riskTier,
        riskScore: beneficiary.riskScore,
        reportCount: beneficiary.reportCount,
        verifiedMerchant: beneficiary.verifiedMerchant,
        summary: beneficiary.summary.slice(0, 400),
        updatedByUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (beneficiary.clusterId) docData.clusterId = beneficiary.clusterId.slice(0, 64);
      await setDoc(ref, docData);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function syncFraudReportStatusToFirestore(
  reportId: string,
  status: FraudReportStatus,
  resolutionSummary?: string
): Promise<void> {
  const safeId = sanitizeId(reportId);
  const path = `fraudReports/${safeId}`;
  try {
    const ref = doc(db, 'fraudReports', safeId);
    const snap = await getDoc(ref);
    if (!snap.exists()) return;
    const updates: Record<string, unknown> = {
      status,
      updatedAt: serverTimestamp(),
    };
    if (resolutionSummary && resolutionSummary.trim()) {
      updates.resolutionSummary = resolutionSummary.trim().slice(0, 500);
    }
    await updateDoc(ref, updates);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribeToSharedEvents(
  onData: (count: number) => void
): Unsubscribe {
  const q = query(
    collection(db, 'sharedMonitoringEvents'),
    orderBy('createdAt', 'desc'),
    limit(20)
  );
  return onSnapshot(
    q,
    (snap) => onData(snap.size),
    (err) => {
      try {
        handleFirestoreError(err, OperationType.LIST, 'sharedMonitoringEvents');
      } catch {
        // Error captured in structured log; handled safely by caller fallback
      }
    }
  );
}
