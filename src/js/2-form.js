const formData = { email: '', message: '' };
const key = 'feedback-form-state';

const form = document.querySelector('.feedback-form');

const saved = localStorage.getItem(key);
if (saved) {
  const data = JSON.parse(saved);
  formData.email = data.email ?? '';
  formData.message = data.message ?? '';
  form.elements.email.value = formData.email;
  form.elements.message.value = formData.message;
}
form.addEventListener('input', event => {
  const { name, value } = event.target;
  formData[name] = value.trim();
  localStorage.setItem(key, JSON.stringify(formData));
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
    return;
  }
  console.log(formData);
  localStorage.removeItem(key);
  form.reset();
  formData.email = '';
  formData.message = '';
});
