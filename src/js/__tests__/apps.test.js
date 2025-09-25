import { ErrorRepository } from '../app';

describe('class ErrorRepository', () => {
  const repository = new ErrorRepository;

  const knownErrors = [
    [404, 'Page not found'],
    [500, 'Internal server error'],
  ];

  const unknownErrors = [
    [999, 'Unknown error'],
    [123, 'Unknown error'],
    [777, 'Unknown error'],
  ];

  describe.each(knownErrors)('Код %i', (code, expectMessage) => {
    test(`Должен возвращать: ${expectMessage}`, () => {
      expect(repository.translate(code)).toBe(expectMessage);
    });
  });

  describe.each(unknownErrors)('Код %i', (code, expectMessage) => {
    test(`Должен возвращать: ${expectMessage}`, () => {
      expect(repository.translate(code)).toBe(expectMessage);
    });
  });

  test('Должен быть Map', () => {
    expect(repository.errors).toBeInstanceOf(Map);
  });
});
