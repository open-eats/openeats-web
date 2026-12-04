import validation from '../actions/validation';

const check = (name, value) =>
  validation.find(v => v.name === name).validators.map(f => f(value)).join('');

test('Nutrition values are optional', () => {
  ['calories', 'carbs', 'fiber'].forEach(name => {
    [null, '', 0, '0', '12'].forEach(value => expect(check(name, value)).toBe(''));
  });
});

test('Nutrition values must be non-negative numbers', () => {
  ['calories', 'carbs', 'fiber'].forEach(name => {
    expect(check(name, '-1')).not.toBe('');
    expect(check(name, 'abc')).not.toBe('');
  });
});

test('Only calories must be whole', () => {
  expect(check('calories', '1.5')).not.toBe('');
  expect(check('carbs', '1.5')).toBe('');
  expect(check('fiber', '1.5')).toBe('');
});
