const { gerarHash, verificarSenha, validarEmail } = require('../BackEnd/src/services/senhas');

test('a criação exige senha com 12 caracteres e impede truncamento pelo bcrypt', async () => {
    await expect(gerarHash('curta')).rejects.toThrow('12 caracteres');
    await expect(gerarHash('á'.repeat(37))).rejects.toThrow('72 bytes');
    await expect(verificarSenha('a'.repeat(73), 'hash')).resolves.toBe(false);
});

test.each(['', 'sem-arroba', 'a@b', [], null])('rejeita e-mail inválido: %j', email => {
    expect(validarEmail(email)).toBe(false);
});
