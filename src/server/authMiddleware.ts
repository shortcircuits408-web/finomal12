import fs from 'node:fs';
import path from 'node:path';
import type { NextFunction, Request, Response } from 'express';
import { getApp, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import type { BankRole } from '../shared/types';
import type { FinomalDatabase } from './db';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'shortcircuits408@gmail.com';

export interface AuthenticatedCaller {
  uid: string;
  email: string;
  emailVerified: boolean;
  bankRole: BankRole | null;
}

declare global {
  namespace Express {
    interface Request {
      authUser?: AuthenticatedCaller;
    }
  }
}

let firebaseAdminProjectId: string | null = null;

function loadFirebaseProjectId(): string | null {
  if (firebaseAdminProjectId !== null) return firebaseAdminProjectId;
  const envProjectId =
    process.env.FIREBASE_PROJECT_ID?.trim() || process.env.GOOGLE_CLOUD_PROJECT?.trim();
  const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
  if (fs.existsSync(configPath)) {
    try {
      const raw = JSON.parse(fs.readFileSync(configPath, 'utf-8')) as { projectId?: string };
      if (raw.projectId && raw.projectId !== 'remixed-project-id') {
        firebaseAdminProjectId = raw.projectId;
        return firebaseAdminProjectId;
      }
    } catch {
      // Fall back to environment variable below
    }
  }
  if (envProjectId) {
    firebaseAdminProjectId = envProjectId;
    return firebaseAdminProjectId;
  }
  return null;
}

function getFirebaseAdminAuth() {
  const projectId = loadFirebaseProjectId();
  if (!projectId) return null;
  const app = getApps().length ? getApp() : initializeApp({ projectId });
  return getAuth(app);
}

export function resolveBankRole(
  db: FinomalDatabase,
  uid: string,
  email: string,
  emailVerified: boolean
): BankRole | null {
  if (!emailVerified) return null;
  if (email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL) {
    return 'admin';
  }
  const record = db.getBankUser(uid);
  if (record && record.active) {
    return record.role;
  }
  const byEmail = db.getBankUserByEmail(email);
  if (byEmail && byEmail.active) {
    return byEmail.role;
  }
  return null;
}

export function createAuthMiddleware(
  db: FinomalDatabase,
  options: { bypassAuthForTest?: boolean } = {}
) {
  async function requireAuth(req: Request, res: Response, next: NextFunction): Promise<void> {
    if (options.bypassAuthForTest) {
      const testUid = (req.headers['x-test-uid'] as string) || 'test-user-1';
      const testEmail = (req.headers['x-test-email'] as string) || 'consumer@example.com';
      const testRoleHeader = req.headers['x-test-role'] as BankRole | undefined;
      const resolvedRole =
        testRoleHeader ?? resolveBankRole(db, testUid, testEmail, true);
      req.authUser = {
        uid: testUid,
        email: testEmail,
        emailVerified: true,
        bankRole: resolvedRole,
      };
      next();
      return;
    }

    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      res.status(401).json({
        error: 'UNAUTHORIZED',
        message: 'Authentication token required.',
      });
      return;
    }

    const token = header.slice('Bearer '.length).trim();
    if (!token) {
      res.status(401).json({ error: 'UNAUTHORIZED', message: 'Empty bearer token.' });
      return;
    }

    const auth = getFirebaseAdminAuth();
    if (!auth) {
      res.status(503).json({
        error: 'AUTH_NOT_CONFIGURED',
        message: 'Firebase Authentication is not configured on the server.',
      });
      return;
    }

    try {
      const decoded = await auth.verifyIdToken(token);
      const email = (decoded.email || '').toLowerCase();
      const emailVerified = Boolean(decoded.email_verified);
      const bankRole = resolveBankRole(db, decoded.uid, email, emailVerified);

      req.authUser = {
        uid: decoded.uid,
        email,
        emailVerified,
        bankRole,
      };
      next();
    } catch {
      res.status(401).json({
        error: 'INVALID_TOKEN',
        message: 'Invalid or expired Firebase authentication token.',
      });
    }
  }

  function requireBankRole(allowed: BankRole[]) {
    return (req: Request, res: Response, next: NextFunction): void => {
      const caller = req.authUser;
      if (!caller || !caller.emailVerified) {
        res.status(401).json({ error: 'UNAUTHORIZED', message: 'Verified bank sign-in required.' });
        return;
      }
      if (!caller.bankRole || !allowed.includes(caller.bankRole)) {
        res.status(403).json({
          error: 'FORBIDDEN',
          message: 'Your account does not have the required FINOMAL Bank Intelligence role.',
        });
        return;
      }
      next();
    };
  }

  async function optionalAuth(req: Request, _res: Response, next: NextFunction): Promise<void> {
    if (options.bypassAuthForTest) {
      if (req.headers['x-test-uid'] || req.headers['x-test-email'] || req.headers['x-test-role']) {
        const testUid = (req.headers['x-test-uid'] as string) || 'test-user-1';
        const testEmail = (req.headers['x-test-email'] as string) || 'consumer@example.com';
        const testRoleHeader = req.headers['x-test-role'] as BankRole | undefined;
        req.authUser = {
          uid: testUid,
          email: testEmail,
          emailVerified: true,
          bankRole: testRoleHeader ?? resolveBankRole(db, testUid, testEmail, true),
        };
      }
      next();
      return;
    }

    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
      next();
      return;
    }
    const token = header.slice('Bearer '.length).trim();
    const auth = token ? getFirebaseAdminAuth() : null;
    if (!auth) {
      next();
      return;
    }
    try {
      const decoded = await auth.verifyIdToken(token);
      const email = (decoded.email || '').toLowerCase();
      const emailVerified = Boolean(decoded.email_verified);
      req.authUser = {
        uid: decoded.uid,
        email,
        emailVerified,
        bankRole: resolveBankRole(db, decoded.uid, email, emailVerified),
      };
    } catch {
      // Treat invalid optional token as anonymous
    }
    next();
  }

  return { requireAuth, requireBankRole, optionalAuth };
}
