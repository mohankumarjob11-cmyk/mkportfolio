import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { filterProjects, normalizeTechStackList, parseInitialIntroPreference } from './portfolioHelpers';
import { isPdfMagicBytes } from './resumeDownload';

test('filterProjects filters accurately by category', () => {
  const sample = [
    { id: 'star-fibernet', filterGroup: 'web' as const },
    { id: 'foodnet', filterGroup: 'ai' as const },
    { id: 'wellwar', filterGroup: 'web' as const },
  ];
  assert.equal(filterProjects(sample, 'all').length, 3);
  assert.deepEqual(
    filterProjects(sample, 'web').map((p) => p.id),
    ['star-fibernet', 'wellwar']
  );
  assert.deepEqual(
    filterProjects(sample, 'ai').map((p) => p.id),
    ['foodnet']
  );
});

test('normalizeTechStackList deduplicates and trims comma-separated tags', () => {
  assert.deepEqual(normalizeTechStackList(' React.js, Node.js , react.js, , MongoDB '), [
    'React.js',
    'Node.js',
    'MongoDB',
  ]);
});

test('parseInitialIntroPreference skips loader on autostart=1 or reduced motion', () => {
  assert.equal(parseInitialIntroPreference('?autostart=1', false), true);
  assert.equal(parseInitialIntroPreference('', true), true);
  assert.equal(parseInitialIntroPreference('', false), false);
});

test('PROFILE.contact contains only email, phone, linkedin, and github without old portfolio URL', () => {
  const contactKeys = Object.keys(PROFILE.contact).sort();
  assert.deepEqual(contactKeys, ['email', 'github', 'linkedin', 'phone']);
  assert.equal(PROFILE.portfolioUrl, 'https://mohankumar-t-portfolio.ai.studio');
  assert.equal(JSON.stringify(PROFILE).includes('snv3'), false);
  assert.deepEqual(
    PROFILE.languages.map((l) => l.name),
    ['Tamil', 'English']
  );
});

test('PROJECTS includes all five required projects including Star Fibernet and Wellwar IT Solutions', () => {
  assert.equal(PROJECTS.length, 5);
  assert.deepEqual(
    PROJECTS.map((p) => p.id),
    ['star-fibernet', 'wellwar-it', 'foodnet', 'voice-assistant-win11', 'forest-fire-alert']
  );
});

test('Resume PDF exists at /public/Mohankumar_T_Resume.pdf and begins with valid %PDF- header', () => {
  assert.equal(PROFILE.resumePath, '/Mohankumar_T_Resume.pdf');
  const pdfFile = path.resolve(process.cwd(), 'public', 'Mohankumar_T_Resume.pdf');
  assert.equal(fs.existsSync(pdfFile), true);
  const bytes = new Uint8Array(fs.readFileSync(pdfFile));
  assert.equal(isPdfMagicBytes(bytes), true);
  assert.equal(isPdfMagicBytes(new TextEncoder().encode('<!doctype html>')), false);
});
