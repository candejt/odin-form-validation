
const form = document.getElementById('main-form');
const email = document.getElementById('email');
const country = document.getElementById('country');
const zip = document.getElementById('zip');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm');

const emailError = document.querySelector('#email + .error');
const countryError = document.querySelector('#country + .error');
const zipError = document.querySelector('#zip + .error');
const passwordError = document.querySelector('#password + .error');
const confirmError = document.querySelector('#confirm + .error');

function showError(input, errorSpan){
    if (input.validity.valueMissing){
        errorSpan.textContent = "This field is mandatory";
    }else if (input.id === 'email' && input.validity.typeMismatch){
        errorSpan.textContent = "Incorrect format (i.e.: user@mail.com)";
    } else if (input.id === 'zip' && input.validity.patternMismatch){
        errorSpan.textContent = "Zip code must contain 5 digits";
    } else if (input.id === 'password' && input.validity.tooShort){
        errorSpan.textContent = "At least ${input.minLength} characters";
    } else if (input.id === 'confirm' && input.hasAttribute('data-mismatch')){
        errorSpan.textContent = 'Passwords are not the same';
    }
    errorSpan.className = "error active"
}

email.addEventListener('input', ()=>{
    if (email.validity.valid){
        emailError.textContent='';
        emailError.className="error";
    }else{
        showError(email, emailError)
    }
})

country.addEventListener ('input', ()=>{
    if (country.validity.valid){
        countryError.textContent='';
        countryError.className="error";
    }else{
        showError(country, countryError)
    }
})

zip.addEventListener('input', ()=>{
    if (zip.validity.valid){
        zipError.textContent='';
        zipError.className="error";
    }else{
        showError(zip, zipError)
    }
})

password.addEventListener('input', ()=>{
    if (password.validity.valid){
        passwordError.textContent='';
        passwordError.className="error";
    }else{
        showError(password, passwordError)
    }
})

confirmPassword.addEventListener('input', ()=>{
    if (confirmPassword.value !== password.value){
        confirmPassword.setCustomValidity("Invalid");
        confirmPassword.setAttribute('data-mismatch', 'true');
        showError(confirmPassword, confirmError)
    } else {
        confirmPassword.setCustomValidity("");
        confirmPassword.removeAttribute('data-mismatch');
        confirmError.textContent='';
        confirmError.className="error";
    }
})
form.addEventListener('submit', (e)=>{
    if (!email.validity.valid || !country.validity.valid ||
        !zip.validity.valid || !password.validity.valid || 
        !confirmPassword.validity.valid){
            showError(email, emailError);
            showError(country, countryError);
            showError(zip, zipError);ç
            showError(password, passwordError);
            showError(confirmPassword, confirmError);

            e.preventDefault();
        } else {
            e.preventDefault();
            alert("¡High five! ✋ Form sent successfully!")
        }
})