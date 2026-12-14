import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function Footer() {
    return <footer><div className="wrap foot-row"><div><strong>MediaMarktSaturn</strong><small>Webshop · Ausbildungsprojekt</small></div>
        <nav aria-label="Fußnavigation"><Link to="/produkte">Sortiment</Link><Link to="/kontakt">Kontakt & Service</Link>
        <a href="https://instagram.com/relin_uni" aria-label="Instagram">Instagram <Icon name="arrow-up-right-from-square" /></a>
        <a href="https://facebook.com/relin_uni">Facebook</a><a href="https://twitter.com/relin_official">X</a></nav></div></footer>;
}
