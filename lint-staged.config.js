module.exports = {
  '*.ts': ['eslint --fix', 'prettier --write', 'jest --findRelatedTests'],
  '*.html': ['eslint --fix', 'prettier --write'],
  '*.scss': ['prettier --write']
};
