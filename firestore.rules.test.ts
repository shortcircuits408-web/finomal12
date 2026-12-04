import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const blueprintPath = path.resolve(process.cwd(), 'firebase-blueprint.json');

test('firestore.rules enforces global deny, Eight Pillars, and all blueprint collections', () => {
  const rules = fs.readFileSync(rulesPath, 'utf-8');
  const blueprint = JSON.parse(fs.readFileSync(blueprintPath, 'utf-8')) as {
    firestore: Record<string, unknown>;
  };

  assert.match(rules, /rules_version\s*=\s*'2';/);
  assert.match(rules, /match \/\{document=\*\*\} \{\s*allow read, write: if false;/);
  assert.match(rules, /function isValidId\(id\)/);
  assert.match(rules, /email_verified == true/);

  const requiredCollections = [
    'consumerProfiles',
    'consumerTransactions',
    'fraudReports',
    'sharedMonitoringEvents',
    'bankUsers',
    'beneficiaryIntel',
    'investigations',
    'auditLogs',
  ];

  for (const col of requiredCollections) {
    assert.ok(
      Object.keys(blueprint.firestore).some((k) => k.startsWith(`/${col}`)),
      `Blueprint missing collection ${col}`
    );
    assert.ok(rules.includes(`match /${col}/`), `Rules missing match block for ${col}`);
  }

  // Ensure auditLogs are immutable and investigations are strictly bank staff only
  assert.match(rules, /match \/auditLogs\/\{logId\}[\s\S]*allow update, delete: if false;/);
  assert.match(rules, /match \/investigations\/\{caseId\}[\s\S]*allow get: if isValidId\(caseId\) && isBankStaff\(\);/);
});
