module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'subject-case': [2, 'always', ['sentence-case']], // Override @commitlint/config-conventional
    'type-enum': [
      2,
      'always',
      ['build', 'chore', 'ci', 'docs', 'feature', 'fix', 'perf', 'refactor', 'revert', 'style', 'test']
    ],
    'header-max-length': [0, 'always', 255],
  },
  parserPreset: {
    parserOpts: {
      headerPattern: /^(feature|fix|perf|refactor|chore|docs|revert|style|test|build|ci)(\(\w.+\))?:\s([A-Z0-9]{1,10}-\d{1,5}\s)+([A-Z].{5,})$/,
      headerCorrespondence: ['type', 'scope', 'issue', 'subject']
    }
  }
}
