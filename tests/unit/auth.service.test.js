const authService = require('../../src/services/auth.service');

describe('authService.autenticar', () => {
  const ORIGINAL_ENV = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...ORIGINAL_ENV };
  });

  afterAll(() => {
    process.env = ORIGINAL_ENV;
  });

  it('retorna true para login e senha padrão corretos', () => {
    expect(authService.autenticar('adminjurassic', '1')).toBe(true);
  });

  it('retorna false para senha incorreta', () => {
    expect(authService.autenticar('adminjurassic', 'errada')).toBe(false);
  });

  it('retorna false para login incorreto', () => {
    expect(authService.autenticar('outro', '1')).toBe(false);
  });

  it('retorna false quando campos não são strings', () => {
    expect(authService.autenticar(undefined, undefined)).toBe(false);
    expect(authService.autenticar(123, {})).toBe(false);
  });
});
