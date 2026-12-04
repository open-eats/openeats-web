import React from 'react';
import NutritionPanel from '../components/NutritionPanel';
import createComponentWithIntl from '../../../config/jest/createComponentWithIntl';

const render = props => createComponentWithIntl(<NutritionPanel { ...props } />);
const cells = component => component.root.findAllByType('td').map(td => td.children.join(''));

test('Nutrition panel is hidden without values', () => {
  expect(render({}).toJSON()).toBeNull();
  expect(render({ calories: null, carbs: null, fiber: null, netCarbs: null }).toJSON()).toBeNull();
});

test('Nutrition panel shows all values', () => {
  const component = render({ calories: 350, carbs: 30.3, fiber: 10.1, netCarbs: 20.2 });
  expect(cells(component)).toEqual(['350', '30.3 g', '10.1 g', '20.2 g']);
});

test('Nutrition panel shows zero and marks unknown values', () => {
  const component = render({ calories: null, carbs: 0, fiber: null, netCarbs: null });
  expect(cells(component)).toEqual(['—', '0 g', '—', '—']);
});
