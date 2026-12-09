import { useState, type FormEvent } from 'react'

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label htmlFor="name">Nombre</label>
      <input id="name" name="name" type="text" autoComplete="name" required />

      <label htmlFor="email">Correo electrónico</label>
      <input id="email" name="email" type="email" autoComplete="email" required />

      <label htmlFor="message">¿Qué tienes en mente?</label>
      <textarea id="message" name="message" rows={4} required />

      <button className="button button--primary" type="submit">
        Probar el formulario <span aria-hidden="true">↗</span>
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {submitted
          ? 'Listo: esta es una demostración. No se enviaron tus datos.'
          : 'Al personalizar el sitio, este formulario se conecta al canal elegido.'}
      </p>
    </form>
  )
}

export default ContactForm
