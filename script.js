// References to input controls and buttons.
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const calculateButton = document.getElementById('calculateBtn');
const resetButton = document.getElementById('resetBtn');

// References to BMI result elements.
const resultCard = document.getElementById('resultCard');
const bmiValue = document.getElementById('bmiValue');
const categoryBadge = document.getElementById('categoryBadge');
const categoryIcon = document.getElementById('categoryIcon');
const categoryText = document.getElementById('categoryText');
const resultMessage = document.getElementById('resultMessage');

// References to weight adjustment elements.
const adjustmentCard = document.getElementById('adjustmentCard');
const adjustmentIcon = document.getElementById('adjustmentIcon');
const adjustmentTitle = document.getElementById('adjustmentTitle');
const adjustmentAmount = document.getElementById('adjustmentAmount');
const adjustmentMessage = document.getElementById('adjustmentMessage');

const inputFields = [
  {
    input: weightInput,
    error: document.getElementById('weightError'),
    label: 'Weight'
  },
  {
    input: heightInput,
    error: document.getElementById('heightError'),
    label: 'Height'
  }
];

// Read and validate a positive number.
function readPositiveNumber(field) {
  const rawValue = field.input.value;

  const valueText =
    rawValue === null || rawValue === undefined
      ? ''
      : String(rawValue).trim();

  if (valueText === '') {
    return {
      valid: false,
      message: `Please enter your ${field.label.toLowerCase()}.`
    };
  }

  const value = Number(valueText);

  if (!Number.isFinite(value)) {
    return {
      valid: false,
      message: `Enter a valid number for ${field.label.toLowerCase()}.`
    };
  }

  if (value <= 0) {
    return {
      valid: false,
      message: `${field.label} must be greater than zero.`
    };
  }

  return {
    valid: true,
    value: value
  };
}

function showFieldError(field, message) {
  field.error.textContent = message;
  field.error.hidden = false;
  field.input.classList.add('field-invalid');
  field.input.setAttribute('aria-invalid', 'true');
}

function clearFieldError(field) {
  field.error.textContent = '';
  field.error.hidden = true;
  field.input.classList.remove('field-invalid');
  field.input.removeAttribute('aria-invalid');
}

// Determine the category using the unrounded BMI.
function classifyBMI(bmi) {
  if (bmi < 18.5) {
    return {
      label: 'Underweight',
      className: 'category-underweight',
      icon: 'arrow-down-circle-outline',
      message:
        'Your BMI is below the WHO international adult ' +
        'reference range for normal weight.'
    };
  }

  if (bmi < 25) {
    return {
      label: 'Normal weight',
      className: 'category-normal',
      icon: 'checkmark-circle-outline',
      message:
        'Your BMI is within the WHO international adult ' +
        'reference range for normal weight.'
    };
  }

  if (bmi < 30) {
    return {
      label: 'Overweight',
      className: 'category-overweight',
      icon: 'alert-circle-outline',
      message:
        'Your BMI is within the WHO international adult ' +
        'overweight range.'
    };
  }

  return {
    label: 'Obesity',
    className: 'category-obesity',
    icon: 'alert-circle-outline',
    message:
      'Your BMI is within the WHO international adult obesity ' +
      'range. Consider discussing your overall health with a ' +
      'qualified healthcare professional.'
  };
}

function updateWeightAdjustment(bmi, weight, height) {
  const heightSquared = height * height;

  adjustmentCard.className = 'adjustment-card';
  adjustmentAmount.hidden = true;
  adjustmentAmount.textContent = '';

  if (bmi >= 18.5 && bmi < 25) {
    adjustmentCard.classList.add('adjustment-normal');

    adjustmentIcon.setAttribute(
      'name',
      'checkmark-circle-outline'
    );

    adjustmentTitle.textContent = 'You are in the normal range';
    adjustmentMessage.textContent =
      'Very good! Your BMI is within the normal range. ' +
      'Maintain your current weight.';
    return;
  }

  let action;
  let kilograms;

  if (bmi < 18.5) {
    action = 'Gain';
    kilograms = (18.5 * heightSquared) - weight;

    adjustmentCard.classList.add('adjustment-underweight');
    adjustmentIcon.setAttribute(
      'name',
      'trending-up-outline'
    );

    adjustmentTitle.textContent =
      'A gentle step towards the normal range';
  } else {
    action = 'Lose';

    // Use 24.9 as a target below the upper boundary of 25.
    kilograms = weight - (24.9 * heightSquared);

    adjustmentCard.classList.add(
      bmi < 30
        ? 'adjustment-overweight'
        : 'adjustment-obesity'
    );
    adjustmentIcon.setAttribute(
      'name',
      'trending-down-outline'
    );

    adjustmentTitle.textContent =
      'A gentle step towards the normal range';
  }

  if (!Number.isFinite(kilograms) || kilograms < 0) {
    adjustmentTitle.textContent =
      'Please check your measurements';
    adjustmentMessage.textContent =
      'We could not estimate a weight adjustment from these ' +
      'values. Please check your weight and height and try again.';
    adjustmentIcon.setAttribute(
      'name',
      'information-circle-outline'
    );
    adjustmentCard.className = 'adjustment-card';
    return;
  }

  const roundedKg = Number(kilograms.toFixed(1));
  const amountText =
    roundedKg === 0
      ? 'less than 0.1 kg'
      : `${roundedKg.toFixed(1)} kg`;

  const targetWeight =
    action === 'Gain'
      ? 18.5 * heightSquared
      : 24.9 * heightSquared;

  adjustmentAmount.textContent = `${action} ${amountText}`;
  adjustmentAmount.hidden = false;

  adjustmentMessage.textContent =
    bmi < 18.5
      ? `To reach the normal BMI range, the estimated change ` +
        `is to gain ${amountText}, reaching about ` +
        `${targetWeight.toFixed(1)} kg. Small, sustainable ` +
        `steps are a good place to start.`
      : `To reach the normal BMI range, the estimated change ` +
        `is to lose ${amountText}, reaching about ` +
        `${targetWeight.toFixed(1)} kg. Small, sustainable ` +
        `steps can make a difference.`;
}

function calculateBMI() {
  // Hide previous results while validating the new measurements.
  resultCard.hidden = true;
  adjustmentCard.hidden = true;

  let isValid = true;

  const weightResult = readPositiveNumber(inputFields[0]);
  const heightResult = readPositiveNumber(inputFields[1]);

  inputFields.forEach(clearFieldError);

  if (!weightResult.valid) {
    showFieldError(inputFields[0], weightResult.message);
    isValid = false;
  }

  if (!heightResult.valid) {
    showFieldError(inputFields[1], heightResult.message);
    isValid = false;
  }

  if (!isValid) {
    const firstInvalid = inputFields.find(
      field =>
        field.input.getAttribute('aria-invalid') === 'true'
    );

    if (firstInvalid) {
      firstInvalid.input.setFocus();
    }

    return;
  }

  // BMI = weight in kg / height in metres squared.
  const bmi =
    weightResult.value /
    (heightResult.value * heightResult.value);

  if (!Number.isFinite(bmi)) {
    showFieldError(
      inputFields[1],
      'This height is too small to calculate a valid BMI. ' +
      'Please check the value.'
    );
    heightInput.setFocus();
    return;
  }

  const category = classifyBMI(bmi);

  bmiValue.textContent = bmi.toFixed(2);
  categoryText.textContent = category.label;
  categoryIcon.setAttribute('name', category.icon);
  categoryBadge.className =
    `category-badge ${category.className}`;

  resultMessage.textContent = category.message;
  resultCard.hidden = false;

  updateWeightAdjustment(
    bmi,
    weightResult.value,
    heightResult.value
  );

  adjustmentCard.hidden = false;
  adjustmentCard.removeAttribute('hidden');

  resultCard.scrollIntoView({
    behavior: 'smooth',
    block: 'nearest'
  });
}

function resetCalculator() {
  weightInput.value = '';

  inputFields.forEach(clearFieldError);

  resultCard.hidden = true;
  adjustmentCard.hidden = true;

  bmiValue.textContent = '—';
  categoryText.textContent = 'Normal weight';
  resultMessage.textContent = '';

  adjustmentTitle.textContent = 'Weight adjustment';
  adjustmentAmount.textContent = '';
  adjustmentAmount.hidden = true;
  adjustmentMessage.textContent = '';
  adjustmentCard.className = 'adjustment-card';

  weightInput.setFocus();
}

// Connect buttons to their actions.
calculateButton.addEventListener('click', calculateBMI);
resetButton.addEventListener('click', resetCalculator);

// Clear a field's error while the user corrects that field.
inputFields.forEach(field => {
  field.input.addEventListener('ionInput', () => {
    if (field.input.getAttribute('aria-invalid') === 'true') {
      clearFieldError(field);
    }
  });
});