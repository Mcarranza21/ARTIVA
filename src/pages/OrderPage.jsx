import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowIcon } from '../components/Icons'
import { useCommerce } from '../context/useCommerce'
import { formatPrice } from '../data/demoData'
import { createOrderDraft } from '../data/commerceModel'

export default function OrderPage() {
  const { items, subtotal, clearCart } = useCommerce()
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})
  const [demoAccepted, setDemoAccepted] = useState(false)

  function validateField(name, rawValue) {
    const value = rawValue.trim()
    if (!value && name === 'email') return ''
    if (!value) return 'Este campo es obligatorio.'
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return 'Ingresa un correo electrónico válido.'
    }
    if (name === 'phone') {
      let digits = value.replace(/\D/g, '')
      if ((value.startsWith('+502') || digits.length === 11) && digits.startsWith('502')) {
        digits = digits.slice(3)
      }
      if (!/^[2-7]\d{7}$/.test(digits)) {
        return 'Ingresa un número de Guatemala de 8 dígitos, con o sin código +502.'
      }
    }
    return ''
  }

  function validateForm(form) {
    const formData = new FormData(form)
    const nextErrors = {}
    for (const name of ['name', 'email', 'phone', 'address', 'municipality', 'department']) {
      const error = validateField(name, String(formData.get(name) || ''))
      if (error) nextErrors[name] = error
    }
    if (!demoAccepted) nextErrors.demoConsent = 'Debes aceptar que esta solicitud es solo una demostración.'
    setErrors(nextErrors)
    return { valid: Object.keys(nextErrors).length === 0, formData }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const { valid, formData: submittedData } = validateForm(event.currentTarget)
    if (!valid) return

    const formData = Object.fromEntries(submittedData.entries())
    const request = createOrderDraft({
      buyer: formData,
      items: items.map(({ product, quantity }) => ({ productId: product.id, quantity })),
      products: items.map(({ product }) => product),
    })

    try {
      const savedRequests = JSON.parse(window.localStorage.getItem('artiva-order-requests-v1') || '[]')
      const requests = Array.isArray(savedRequests) ? savedRequests : []
      window.localStorage.setItem('artiva-order-requests-v1', JSON.stringify([...requests, request]))
    } catch {
      window.localStorage.setItem('artiva-order-requests-v1', JSON.stringify([request]))
    }

    clearCart()
    setSubmitted(true)
  }

  return (
    <section className="page-shell order-page section-wrap">
      <div className="page-heading">
        <p className="eyebrow"><span className="eyebrow-line" /> EL SIGUIENTE PASO</p>
        <h1>Solicitar pedido</h1>
        <p>Cuéntanos cómo contactarte para coordinar tu solicitud.</p>
      </div>
      <div className="demo-notice" role="note"><strong>Solicitud de demostración.</strong> Este formulario guarda los datos solo en este navegador. No se envía al equipo ARTIVA y no se realizan pagos. En el modelo comercial, ARTIVA coordina con la artesana y el cliente asume el envío.</div>
      {submitted ? (
        <div className="order-success" role="status">
          <span className="success-mark">A</span>
          <p className="eyebrow">SOLICITUD DE DEMOSTRACIÓN REGISTRADA</p>
          <h2>Gracias por acercarte a ARTIVA.</h2>
          <p>La solicitud quedó guardada localmente como demostración. No se envió al equipo ARTIVA ni se generó un pedido real.</p>
          <Link className="button button-dark" to="/catalogo">Volver al catálogo <ArrowIcon /></Link>
        </div>
      ) : items.length === 0 ? (
        <div className="order-empty">
          <h2>Tu bolsa está vacía</h2>
          <p>Agrega una pieza de demostración antes de completar la solicitud.</p>
          <Link className="button button-dark" to="/catalogo">Explorar catálogo <ArrowIcon /></Link>
        </div>
      ) : (
        <div className="order-layout">
          <form className="order-form" noValidate onSubmit={handleSubmit}>
            <div className="form-section-heading"><span>01</span><div><h2>Tus datos de contacto</h2><p>Los campos marcados son obligatorios.</p></div></div>
            <div className="form-grid">
              <label className="form-field form-field-wide">
                Nombre completo
                <input name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} onBlur={(event) => setErrors((current) => ({ ...current, name: validateField('name', event.target.value) }))} onChange={(event) => { if (errors.name) setErrors((current) => ({ ...current, name: validateField('name', event.target.value) })) }} />
                {errors.name && <span className="field-error" id="name-error" role="alert">{errors.name}</span>}
              </label>
              <label className="form-field">
                Correo electrónico (opcional)
                <input name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} onBlur={(event) => setErrors((current) => ({ ...current, email: validateField('email', event.target.value) }))} onChange={(event) => { if (errors.email) setErrors((current) => ({ ...current, email: validateField('email', event.target.value) })) }} />
                {errors.email && <span className="field-error" id="email-error" role="alert">{errors.email}</span>}
              </label>
              <label className="form-field">
                Teléfono
                <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="5555 5555 o +502 5555 5555" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} onBlur={(event) => setErrors((current) => ({ ...current, phone: validateField('phone', event.target.value) }))} onChange={(event) => { if (errors.phone) setErrors((current) => ({ ...current, phone: validateField('phone', event.target.value) })) }} />
                {errors.phone && <span className="field-error" id="phone-error" role="alert">{errors.phone}</span>}
              </label>
              <label className="form-field form-field-wide">
                Dirección o zona de entrega
                <input name="address" autoComplete="street-address" aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? 'address-error' : undefined} onBlur={(event) => setErrors((current) => ({ ...current, address: validateField('address', event.target.value) }))} onChange={(event) => { if (errors.address) setErrors((current) => ({ ...current, address: validateField('address', event.target.value) })) }} />
                {errors.address && <span className="field-error" id="address-error" role="alert">{errors.address}</span>}
              </label>
              <label className="form-field">
                Municipio
                <input name="municipality" autoComplete="address-level2" aria-invalid={Boolean(errors.municipality)} aria-describedby={errors.municipality ? 'municipality-error' : undefined} onBlur={(event) => setErrors((current) => ({ ...current, municipality: validateField('municipality', event.target.value) }))} onChange={(event) => { if (errors.municipality) setErrors((current) => ({ ...current, municipality: validateField('municipality', event.target.value) })) }} />
                {errors.municipality && <span className="field-error" id="municipality-error" role="alert">{errors.municipality}</span>}
              </label>
              <label className="form-field">
                Departamento
                <input name="department" autoComplete="address-level1" aria-invalid={Boolean(errors.department)} aria-describedby={errors.department ? 'department-error' : undefined} onBlur={(event) => setErrors((current) => ({ ...current, department: validateField('department', event.target.value) }))} onChange={(event) => { if (errors.department) setErrors((current) => ({ ...current, department: validateField('department', event.target.value) })) }} />
                {errors.department && <span className="field-error" id="department-error" role="alert">{errors.department}</span>}
              </label>
              <label className="form-field form-field-wide">Nota para el equipo<textarea name="note" rows="3" placeholder="Horario para contactarte u otra indicación" /></label>
            </div>
            <section className="order-breakdown" aria-labelledby="order-breakdown-heading">
              <div className="order-breakdown-heading"><h2 id="order-breakdown-heading">Resumen del pedido</h2><span>{items.length} {items.length === 1 ? 'producto' : 'productos'}</span></div>
              <div className="order-breakdown-items">
                {items.map(({ product, quantity }) => (
                  <article className="order-breakdown-item" key={product.id}>
                    <div><h3>{product.name}</h3><span>Precio unitario: {formatPrice(product.price)} · Cantidad: {quantity}</span></div>
                    <strong>{formatPrice(product.price * quantity)}</strong>
                  </article>
                ))}
              </div>
              <div className="order-grand-total"><span>Subtotal general</span><strong>{formatPrice(subtotal)}</strong></div>
              <div className="order-grand-total"><span>Costo de envío</span><span>Pendiente de cotización</span></div>
            </section>
            <label className={`form-consent${errors.demoConsent ? ' has-error' : ''}`}>
              <input name="demoConsent" type="checkbox" checked={demoAccepted} aria-invalid={Boolean(errors.demoConsent)} aria-describedby={errors.demoConsent ? 'demo-consent-error' : undefined} onChange={(event) => { setDemoAccepted(event.target.checked); if (event.target.checked) setErrors((current) => ({ ...current, demoConsent: '' })) }} />
              <span>Entiendo que este formulario es una demostración y que no se procesará un pago ni se enviará un pedido real.</span>
            </label>
            {errors.demoConsent && <p className="field-error consent-error" id="demo-consent-error" role="alert">{errors.demoConsent}</p>}
            <button type="submit" className="button button-dark">Enviar solicitud de demostración <ArrowIcon /></button>
          </form>
        </div>
      )}
    </section>
  )
}
