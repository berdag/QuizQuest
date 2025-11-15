const form = document.getElementById('form');
const firstname = document.getElementById('firstname');
const lastname = document.getElementById('lastname');
const studentid = document.getElementById('studentid');
const password = document.getElementById('password');
const password2 = document.getElementById('password2');

form.addEventListener('submit', e => {
    e.preventDefault();
    validateInputs();
});

const setError = (element, message) => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');
    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
}

const setSuccess = element => {
    const inputControl = element.parentElement;
    const errorDisplay = inputControl.querySelector('.error');
    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
}

const validateInputs = () => {
    const firstnameValue = firstname.value.trim();
    const lastnameValue = lastname.value.trim();
    const studentidValue = studentid.value.trim();
    const passwordValue = password.value.trim();
    const password2Value = password2.value.trim();

    let valid = true;

    // First name
    if (firstnameValue === '') {
        setError(firstname, 'First name is required');
        valid = false;
    } else {
        setSuccess(firstname);
    }

    // Last name
    if (lastnameValue === '') {
        setError(lastname, 'Last name is required');
        valid = false;
    } else {
        setSuccess(lastname);
    }

    // Student ID
    if (studentidValue === '') {
        setError(studentid, 'Student ID is required');
        valid = false;
    } else if (!/^\d{4}\/\d{2}$/.test(studentidValue)) {
        setError(studentid, 'Student ID must be in the format 0000/00');
        valid = false;
    } else {
        // Check for duplicate Student ID
        let users = JSON.parse(localStorage.getItem('quizquestUsers')) || [];
        const exists = users.some(u => u.studentid === studentidValue);
        if (exists) {
            setError(studentid, 'Student ID already exists');
            valid = false;
        } else {
            setSuccess(studentid);
        }
    }

    // Password
    if (passwordValue === '') {
        setError(password, 'Password is required');
        valid = false;
    } else if (passwordValue.length < 8) {
        setError(password, 'Password must be at least 8 characters');
        valid = false;
    } else {
        setSuccess(password);
    }

    // Confirm password
    if (password2Value === '') {
        setError(password2, 'Please confirm your password');
        valid = false;
    } else if (password2Value !== passwordValue) {
        setError(password2, "Passwords don't match");
        valid = false;
    } else {
        setSuccess(password2);
    }

    // Save user if all validations passed
    if (valid) {
        let users = JSON.parse(localStorage.getItem('quizquestUsers')) || [];
        users.push({
            firstname: firstnameValue,
            lastname: lastnameValue,
            studentid: studentidValue,
            password: passwordValue
        });
        localStorage.setItem('quizquestUsers', JSON.stringify(users));

        alert('Sign up successful! Please log in.');
        window.location.href = 'login.html';
    }
};
