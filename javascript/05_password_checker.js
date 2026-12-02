/*
TASK 5: Password Rule Checker
Topics: strings, functions, conditionals
Check simple password rules. This is a learning example, not secure authentication.
*/

function checkPassword(password) {
  const checks = {
    longEnough: password.length >= 8,
    hasNumber: /[0-9]/.test(password),
    hasUppercase: /[A-Z]/.test(password)
  };

  const isValid = Object.values(checks).every(Boolean);
  return { checks, isValid };
}

const result = checkPassword("LearnJS2026");
console.log(result);
console.log(result.isValid ? "Password meets example rules" : "Password needs improvement");
