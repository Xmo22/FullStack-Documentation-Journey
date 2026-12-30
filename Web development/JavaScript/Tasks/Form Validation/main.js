const inputs = document.querySelectorAll(".fields input");

const rules = {
  username: {
    pattern: /^[a-z]\w{3,15}$/i,
    message: "Start with a letter and use 4–16 letters, numbers or underscores.",
  },
  email: {
    pattern: /^[\w+-]+(?:\.[\w+-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i,
    message: "Enter an email address like name@example.com.",
  },
  phone: {
    pattern: /^\+974 ?\d{4} ?\d{4}$/,
    message: "Use +974 followed by eight digits, like +974 1234 5678.",
  },
  password: {
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
    message: "Use at least 8 characters with uppercase and lowercase letters, a number and a symbol from !@#$%^&*. No spaces or other symbols.",
  },
};

function validateField(input) {
  const rule = rules[input.id];
  const error = document.getElementById(input.id + "-error");
  const isValid = rule.pattern.test(input.value);

  input.setAttribute("aria-invalid", String(!isValid));
  if (isValid) {
    error.textContent = "";
  } else {
    error.textContent = input.value === "" ? "This field is required." : rule.message;
  }
}

inputs.forEach((input) => {
  input.addEventListener("input", () => {
    validateField(input);
  });
});
