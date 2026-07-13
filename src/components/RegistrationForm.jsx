import { useState } from 'react';

const Field = ({ label, children }) => (
  <label className="form-field"><span>{label}<i>*</i></span>{children}</label>
);

export default function RegistrationForm() {
  const [sent, setSent] = useState(false);

  const submit = event => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form className="registration-form" onSubmit={submit}>
      <div className="registration-form__row registration-form__row--three">
        <Field label="Фамилия"><input required name="lastName" placeholder="Иванов" /></Field>
        <Field label="Имя"><input required name="firstName" placeholder="Иван" /></Field>
        <Field label="Отчество"><input required name="middleName" placeholder="Иванович" /></Field>
      </div>
      <div className="registration-form__row">
        <Field label="Организация"><input required name="company" placeholder="Название организации" /></Field>
        <Field label="Должность"><input required name="position" placeholder="Ваша должность" /></Field>
      </div>
      <div className="registration-form__row">
        <Field label="Электронная почта"><input required type="email" name="email" placeholder="name@example.ru" /></Field>
        <Field label="Телефон"><input required type="tel" name="phone" placeholder="+7 999 000-00-00" /></Field>
      </div>
      <div className="registration-form__row">
        <Field label="Город"><input required name="city" placeholder="Воронеж" /></Field>
        <Field label="Тип">
          <select required name="type" defaultValue=""><option value="" disabled>с/х организация, блогер, СМИ...</option><option>Сельскохозяйственная организация</option><option>Семеноводческая компания</option><option>Переработчик</option><option>Блогер / СМИ</option><option>Другое</option></select>
        </Field>
      </div>
      <Field label="Что вы хотите узнать на мероприятии?"><textarea required name="comment" placeholder="Расскажите о профессиональном интересе" /></Field>
      <button className="submit-button" type="submit">{sent ? 'Заявка принята' : 'Зарегистрироваться'}</button>
      {sent && <p className="form-success" role="status">Спасибо! Мы свяжемся с вами для подтверждения участия.</p>}
    </form>
  );
}
