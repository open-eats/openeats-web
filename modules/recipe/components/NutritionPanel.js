import React from 'react'
import PropTypes from 'prop-types'
import {
    injectIntl,
    defineMessages,
} from 'react-intl'

const isSet = value => value !== null && value !== undefined;

const NutritionPanel = ({ calories, carbs, fiber, netCarbs, intl }) => {
  const messages = defineMessages({
    nutrition: {
      id: 'recipe.nutrition',
      description: 'Nutrition table heading',
      defaultMessage: 'Nutrition per serving',
    },
    calories: {
      id: 'recipe.calories',
      description: 'Calories',
      defaultMessage: 'Calories',
    },
    carbs: {
      id: 'recipe.carbs',
      description: 'Carbs',
      defaultMessage: 'Carbs',
    },
    fiber: {
      id: 'recipe.fiber',
      description: 'Fiber',
      defaultMessage: 'Fiber',
    },
    net_carbs: {
      id: 'recipe.net_carbs',
      description: 'Net carbs',
      defaultMessage: 'Net carbs',
    },
  });

  if (![calories, carbs, fiber].some(isSet)) {
    return null;
  }

  const grams = value => isSet(value) ? intl.formatNumber(value) + ' g' : '\u2014';

  return (
    <div className="nutrition">
      <h5>{ intl.formatMessage(messages.nutrition) }</h5>
      <table className="table table-bordered">
        <thead>
          <tr className="active">
            <th>{ intl.formatMessage(messages.calories) }</th>
            <th>{ intl.formatMessage(messages.carbs) }</th>
            <th>{ intl.formatMessage(messages.fiber) }</th>
            <th>{ intl.formatMessage(messages.net_carbs) }</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{ isSet(calories) ? intl.formatNumber(calories) : '\u2014' }</td>
            <td>{ grams(carbs) }</td>
            <td>{ grams(fiber) }</td>
            <td>{ grams(netCarbs) }</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

NutritionPanel.propTypes = {
  calories: PropTypes.number,
  carbs: PropTypes.number,
  fiber: PropTypes.number,
  netCarbs: PropTypes.number,
  intl: PropTypes.object.isRequired,
};

export default injectIntl(NutritionPanel);
