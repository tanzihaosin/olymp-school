import { typograf } from '~/shared/lib/typograf'

export const contactFormData = {
  title: typograf('Хочешь к нам, но остались вопросы? Заполни форму, и мы свяжемся с тобой!'),
  image: '/images/contact-form/call-center.webp',
  privacyUrl: '/files/Политика обработки персональных данных МФТИ.pdf',
  placeholders: { name: typograf('Имя'), email: typograf('Email'), question: typograf('Вопрос / комментарий') },
  consentPrefix: typograf('Я даю'),
  consentLink: typograf('согласие на обработку моих персональных данных'),
  submit: typograf('Задать вопрос'),
  unavailable: typograf('Отправка вопроса пока недоступна.'),
  success: typograf('Заявка успешно отправлена!'),
  required: typograf('Это обязательное поле'),
  invalidEmail: typograf('Введите корректный адрес почты'),
  consentError: typograf('Необходимо ваше согласие'),
}
