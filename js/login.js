// Get form elements
const form = document.getElementById('login-form');
const studentid = document.getElementById('studentid');
const password = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');

// Show/hide password
if (togglePassword) {
  togglePassword.addEventListener('click', () => {
    const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
    password.setAttribute('type', type);
    togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
  });
}

// Form submit event
form.addEventListener('submit', e => {
  e.preventDefault();
  validateInputs();
});

// Set error function with shake animation
const setError = (element, message) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector('.error');

  errorDisplay.innerText = message;
  inputControl.classList.add('error');
  inputControl.classList.remove('success');

  // Add shake animation
  inputControl.classList.add('input-shake');
  setTimeout(() => inputControl.classList.remove('input-shake'), 300);
};

// Set success function
const setSuccess = element => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector('.error');

  errorDisplay.innerText = '';
  inputControl.classList.add('success');
  inputControl.classList.remove('error');
};

// Validate inputs
const validateInputs = () => {
  const studentidValue = studentid.value.trim();
  const passwordValue = password.value.trim();

  let valid = true;

  // Reset success for both fields
  setSuccess(studentid);
  setSuccess(password);

  // Student ID validation
  if (studentidValue === '') {
    setError(studentid, 'Student ID is required');
    valid = false;
  } else if (!/^\d{4}\/\d{2}$/.test(studentidValue)) {
    setError(studentid, 'Student ID must be in the format 0000/00');
    valid = false;
  }

  // Password validation
  if (passwordValue === '') {
    setError(password, 'Password is required');
    valid = false;
  } else if (passwordValue.length < 8) {
    setError(password, 'Password must be at least 8 characters');
    valid = false;
  }

  if (valid) {
    // Get registered users from localStorage
    const users = JSON.parse(localStorage.getItem('quizquestUsers')) || [];

    // Find user by ID
    const userByID = users.find(u => u.studentid === studentidValue);

    if (!userByID) {
      setError(studentid, 'Student ID not found');
    } else if (userByID.password !== passwordValue) {
      setError(password, 'Incorrect password');
    } else {
      // Successful login
      alert(`Welcome, ${userByID.firstname} ${userByID.lastname}!`);
      window.location.href = 'dashboard.html';
    }
  }
};
