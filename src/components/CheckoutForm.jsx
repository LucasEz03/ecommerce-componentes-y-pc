const CheckoutForm = ({ form, errors, submitError, submitting, onChange, onSubmit }) => {
    return (
        <form className="form" onSubmit={onSubmit} noValidate>
        <h2>Datos de entrega</h2>

        <label>
            Nombre y apellido
            <input name="fullName" value={form.fullName} onChange={onChange} />
            {errors.fullName && <span className="field-error">{errors.fullName}</span>}
        </label>

        <label>
            Teléfono
            <input name="phone" value={form.phone} onChange={onChange} />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
        </label>

        <label>
            Dirección
            <input name="address" value={form.address} onChange={onChange} />
            {errors.address && <span className="field-error">{errors.address}</span>}
        </label>

        <label>
            Ciudad
            <input name="city" value={form.city} onChange={onChange} />
            {errors.city && <span className="field-error">{errors.city}</span>}
        </label>

        <label>
            Información adicional (opcional)
            <textarea name="notes" value={form.notes} onChange={onChange} rows="3" />
        </label>

        {submitError && <p className="error">{submitError}</p>}

        <button type="submit" className="form-submit" disabled={submitting}>
            {submitting ? 'Registrando compra...' : 'Confirmar compra'}
        </button>
        </form>
    )
}

export default CheckoutForm