// Campo's configs go last, so nothing after them can turn one of its rules off.
export default {
  extends: [
    'stylelint-config-recommended',
    '@campo-design/lint/stylelint-breakpoints',
    '@campo-design/lint/stylelint',
  ],
};
