import { useState } from 'react';
import { useCart } from './CartContext';
import { price } from '../utils/catalog';

export default function Checkout({ onSuccess }) {
    const { cartItems, getTotalPrice, completeOrder, cancelCheckout } = useCart();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    async function submit(event) {
        event.preventDefault();
        const customer = Object.fromEntries(new FormData(event.currentTarget));
        setBusy(true);
        try {
            const result = await completeOrder({ customer, items: cartItems, total: getTotalPrice(), orderDate: new Date().toISOString() });
            if (result.success) onSuccess(result.orderId);
            else setError(result.message || 'Die Bestellung ist fehlgeschlagen.');
        } catch { setError('Die Bestellung ist fehlgeschlagen. Bitte versuche es erneut.'); }
        finally { setBusy(false); }
    }
    return <form className="checkout" onSubmit={submit}><div>
        <fieldset><legend>Persönliche Daten</legend><div className="form-grid">
            <label>Vorname<input name="firstName" autoComplete="given-name" required /></label>
            <label>Nachname<input name="lastName" autoComplete="family-name" required /></label>
            <label>E-Mail<input type="email" name="email" autoComplete="email" required /></label>
            <label>Telefon (optional)<input type="tel" name="phone" autoComplete="tel" /></label>
        </div></fieldset>
        <fieldset><legend>Lieferadresse</legend><div className="form-grid">
            <label className="full">Straße und Hausnummer<input name="address" autoComplete="street-address" required /></label>
            <label>Postleitzahl<input name="postalCode" autoComplete="postal-code" required /></label>
            <label>Ort<input name="city" autoComplete="address-level2" required /></label>
        </div></fieldset>
        <fieldset><legend>Zahlungsart</legend>{[['credit-card', 'Kreditkarte'], ['paypal', 'PayPal'], ['bank-transfer', 'Überweisung']].map(([value, name], i) =>
            <label className="radio" key={value}><input type="radio" name="paymentMethod" value={value} defaultChecked={i === 0} />{name}</label>)}</fieldset>
        </div><aside className="summary"><h3>Deine Bestellung</h3>{cartItems.map(i => <p key={i.productId}>{i.quantity} × {i.name}</p>)}
            <strong className="price">{price.format(getTotalPrice())}</strong><p>Testbestellung im Ausbildungsprojekt.</p>
            {error && <p role="alert">{error}</p>}
            <button className="btn primary" disabled={busy}>{busy ? 'Wird verarbeitet …' : 'Testbestellung abschließen'}</button>
            <button type="button" className="plain" onClick={cancelCheckout}>Zurück zum Warenkorb</button>
        </aside></form>;
}
