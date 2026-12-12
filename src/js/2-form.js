const formState = { email: '', message: '' };
const key = 'feedback-form-state';

const form = document.querySelector('.feedback-form');

form.addEventListener('input', event => {
  const { name, value } = event.target;
  formState[name] = value.trim();
  localStorage.setItem(key, JSON.stringify(formState));
});

const saved = localStorage.getItem(key);
if (saved) {
  const data = JSON.parse(saved);
  formState.email = data.email ?? '';
  formState.message = data.message ?? '';
  form.elements.email.value = formState.email;
  form.elements.message.value = formState.message;
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (formState.email === '' || formState.message === '') {
        alert('Fill please all fields');
        return
    }
    console.log(...formState);
    localStorage.removeItem(key);
    form.reset();
    formState.email = '';
    formState.message = '';
})