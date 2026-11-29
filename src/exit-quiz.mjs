export const exitQuizDuration = 5 * 60 * 1000;

export const exitQuestions = [
  {
    id:'variable-value',
    topic:'Variable & value',
    question:'What is the variable name, and what does it hold now?',
    code:'var myDrink = "water";\nmyDrink = "orange juice";',
    answer:'The variable is myDrink. Its current value is "orange juice".',
    answerCode:'myDrink = "orange juice"',
    explanation:'The name stays the same. The second assignment replaces the old value; it does not keep both drinks.',
    teacherNote:'Allow one minute of independent writing. Ask what changed and what stayed the same. Look for students who keep both values or confuse the name with the contents.'
  },
  {
    id:'value-types',
    topic:'String & Integer',
    question:'Which variable holds an Integer, and which holds a String?',
    code:'var price = 15;\nvar priceLabel = "15";',
    answer:'price holds an Integer. priceLabel holds a String.',
    answerCode:'15   → Integer\n"15" → String',
    explanation:'Quotation marks make "15" text. Without quotation marks, 15 is a whole number in this lesson.',
    teacherNote:'Allow one minute. Ask students to explain their choice using the quotation marks. A common misconception is that anything containing digits must be an Integer.'
  },
  {
    id:'name-and-assign',
    topic:'Naming & assignment',
    question:'Fix the variable name. What value will the corrected statement store?',
    code:'var 2price = 10 + 5;',
    answer:'With a valid name such as price2, the stored value is 15.',
    answerCode:'var price2 = 10 + 5;',
    explanation:'A variable name cannot start with a digit. Evaluate 10 + 5 first, then assign the result using =. Other valid names, such as price, also work.',
    teacherNote:'Allow one minute, then use the final two minutes to compare answers. Accept any meaningful valid name. The original statement is invalid, so it stores no value until corrected. Collect all three written responses as exit evidence.'
  }
];

export function formatQuizTime(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2,'0')}`;
}
