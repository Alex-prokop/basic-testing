// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

type ValidCase = {
  a: number;
  b: number;
  action: Action;
  expected: number;
};

const validCases: ValidCase[] = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 5, b: 2, action: Action.Subtract, expected: 3 },
  { a: 4, b: 3, action: Action.Multiply, expected: 12 },
  { a: 8, b: 2, action: Action.Divide, expected: 4 },
  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
];

type InvalidActionCase = {
  a: unknown;
  b: unknown;
  action: unknown;
};

const invalidActionCases: InvalidActionCase[] = [
  { a: 1, b: 2, action: '%' },
  { a: 1, b: 2, action: null },
  { a: 1, b: 2, action: 'ADD' },
];

type InvalidArgsCase = {
  a: unknown;
  b: unknown;
  action: Action;
};

const invalidArgsCases: InvalidArgsCase[] = [
  { a: '1', b: 2, action: Action.Add },
  { a: 1, b: '2', action: Action.Subtract },
  { a: '1', b: '2', action: Action.Multiply },
];

describe('simpleCalculator (table tests)', () => {
  test.each(validCases)(
    'should correctly calculate %p',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });

      expect(result).toBe(expected);
    },
  );

  test.each(invalidActionCases)(
    'should return null for invalid action %#',
    ({ a, b, action }) => {
      const result = simpleCalculator({ a, b, action });

      expect(result).toBeNull();
    },
  );

  test.each(invalidArgsCases)(
    'should return null for invalid arguments %#',
    ({ a, b, action }) => {
      const result = simpleCalculator({ a, b, action });

      expect(result).toBeNull();
    },
  );
});
