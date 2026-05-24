// Імпорт бібліотеки сповіщень та її стилів
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

// Пошук елемента форми
const form = document.querySelector('.form');

// Слухач події надсилання форми
form.addEventListener('submit', event => {
  event.preventDefault(); // Запобігаємо перезавантаженню сторінки

  // Отримуємо дані з форми за допомогою FormData
  const formData = new FormData(event.currentTarget);
  const delay = Number(formData.get('delay'));
  const state = formData.get('state');

  // Створюємо функцію-генератор промісу
  createPromise(delay, state)
    .then(delayValue => {
      // Обробка успішного виконання (Fulfilled)
      iziToast.success({
        title: 'OK',
        message: `✅ Fulfilled promise in ${delayValue}ms`,
        position: 'topRight',
      });
    })
    .catch(delayValue => {
      // Обробка відхилення промісу (Rejected)
      iziToast.error({
        title: 'Error',
        message: `❌ Rejected promise in ${delayValue}ms`,
        position: 'topRight',
      });
    });

  // Очищаємо поля форми після сабміту
  form.reset();
});

// Функція, яка повертає проміс із затримкою
function createPromise(delay, state) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (state === 'fulfilled') {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
}
