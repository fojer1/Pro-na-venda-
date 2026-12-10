export interface DirtyDozenCase {
  id: number;
  name: string;
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload: Record<string, unknown>;
}

export const DIRTY_DOZEN_SECURITY_CASES: DirtyDozenCase[] = [
  {
    id: 1,
    name: 'Unauthenticated read on private student PII',
    path: '/users/userA/private/info',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    payload: {},
  },
  {
    id: 2,
    name: 'Unverified email creating academyProgress',
    path: '/academyProgress/userA',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { uid: 'userA', email_verified: false },
  },
  {
    id: 3,
    name: 'Identity spoofing on create (uid mismatch)',
    path: '/academyProgress/userA',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { uid: 'userB' },
  },
  {
    id: 4,
    name: 'Cross-user PII read attempt',
    path: '/users/userA/private/info',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
    payload: { callerUid: 'userB' },
  },
  {
    id: 5,
    name: 'Collection listing attempt on academyProgress',
    path: '/academyProgress',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
    payload: {},
  },
  {
    id: 6,
    name: 'Shadow update injecting unauthorized isAdmin field',
    path: '/users/userA/private/info',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { isAdmin: true },
  },
  {
    id: 7,
    name: 'Mutating immutable createdAt or email on update',
    path: '/users/userA/private/info',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { email: 'spoofed@example.com' },
  },
  {
    id: 8,
    name: 'Client-forged timestamp instead of server request.time',
    path: '/academyProgress/userA',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { updatedAt: '2020-01-01T00:00:00Z' },
  },
  {
    id: 9,
    name: 'Path ID poisoning with invalid characters',
    path: '/academyProgress/userA..invalid',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { uid: 'userA..invalid' },
  },
  {
    id: 10,
    name: 'Oversized completedLessonIds array (> 40 items)',
    path: '/academyProgress/userA',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { completedLessonIdsLength: 45 },
  },
  {
    id: 11,
    name: 'Value poisoning on totalScore (negative or out of bounds)',
    path: '/academyProgress/userA',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { totalScore: 999999 },
  },
  {
    id: 12,
    name: 'Direct delete attempt on protected student document',
    path: '/users/userA/private/info',
    operation: 'delete',
    expected: 'PERMISSION_DENIED',
    payload: {},
  },
];
