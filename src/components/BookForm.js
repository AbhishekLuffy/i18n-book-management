import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

function BookForm() {
  const { t } = useTranslation();

  const [values, setValues] = useState({ title: '', author: '' });
  const [errors, setErrors] = useState({});

  const validate = (values) => {
    const errors = {};
    if (!values.title) {
      errors.title = t('errors.required');
    } else if (values.title.length < 3) {
      errors.title = t('errors.minLength', { count: 3 });
    }
    if (!values.author) {
      errors.author = t('errors.required');
    } else if (values.author.length < 3) {
      errors.author = t('errors.minLength', { count: 3 });
    }
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert(`${t('buttons.addBook')}: ${values.title} - ${values.author}`);
      setValues({ title: '', author: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: '20px auto' }}>
      <div>
        <label>
          {t('fields.title')}
          <input
            type="text"
            name="title"
            value={values.title}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', margin: '8px 0' }}
          />
        </label>
        {errors.title && (
          <div style={{ color: 'red', marginBottom: '10px' }}>{errors.title}</div>
        )}
      </div>
      <div>
        <label>
          {t('fields.author')}
          <input
            type="text"
            name="author"
            value={values.author}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', margin: '8px 0' }}
          />
        </label>
        {errors.author && (
          <div style={{ color: 'red', marginBottom: '10px' }}>{errors.author}</div>
        )}
      </div>
      <button type="submit" style={{ padding: '10px 20px', marginRight: '10px' }}>
        {t('buttons.addBook')}
      </button>
      <button
        type="button"
        onClick={() => {
          setValues({ title: '', author: '' });
          setErrors({});
        }}
        style={{ padding: '10px 20px' }}
      >
        {t('buttons.cancel')}
      </button>
    </form>
  );
}

export default BookForm;
