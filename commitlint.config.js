const SCOPES = [
  'web',
  'api',
  'shared',
  'events',
  'registrations',
  'approvals',
  'conflicts',
  'notifications',
  'dashboard',
  'auth',
  'ci',
  'deps',
];

export default {
  extends: ['@commitlint/config-conventional'],
  rules: { 'scope-enum': [2, 'always', SCOPES] },
};
