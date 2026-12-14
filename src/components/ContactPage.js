import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function ContactPage() {
    const [sent, setSent] = useState(false);
    return <div className="wrap page">
        <p className="crumb"><Link to="/">Startseite</Link> / Kontakt</p><h1>Kontakt & Service</h1>
        <div className="contact-grid"><section className="panel"><h2>Schreib uns eine Nachricht</h2>
            <form onSubmit={e => { e.preventDefault(); e.currentTarget.reset(); setSent(true); }} onChange={() => setSent(false)}>
                <div className="form-grid"><label>Vorname<input name="firstName" autoComplete="given-name" required /></label>
                <label>Nachname<input name="lastName" autoComplete="family-name" required /></label>
                <label>E-Mail<input name="email" type="email" autoComplete="email" required /></label>
                <label>Telefon (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
                <label className="full">Betreff<input name="subject" required /></label>
                <label className="full">Deine Nachricht<textarea name="message" rows="5" required /></label></div>
                <p className="muted">Dieses Formular dient zur Demonstration im Ausbildungsprojekt.</p>
                <button className="btn primary">Nachricht testen <Icon name="arrow-right" /></button>
                {sent && <p role="status">Danke! Das Demo-Formular wurde erfolgreich ausgefüllt.</p>}
            </form></section>
            <aside className="contact-aside"><Icon name="headset" /><h2>Kundenservice</h2>
                <h3>Telefon</h3><a href="tel:+49841123456">+49 (0) 841 123456</a><p>Mo–Fr 08–20 Uhr<br />Sa 09–18 Uhr</p>
                <h3>E-Mail</h3><a href="mailto:kundenservice@mediamarktsaturn.de">kundenservice@mediamarktsaturn.de</a>
                <h3>Adresse</h3><p>MediaMarktSaturn<br />Media-Saturn-Straße 1<br />85053 Ingolstadt</p>
            </aside></div>
    </div>;
}
