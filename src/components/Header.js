import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { categories, categoryPath } from '../utils/catalog';
import logo from '../images/logo.png';

import Icon from './Icon';

export default function Header({ onShowCart }) {
    const { getTotalItems } = useCart();
    const { pathname, search } = useLocation();
    const query = new URLSearchParams(search).get('q') || '';
    const [term, setTerm] = useState(query);
    const navigate = useNavigate();
    useEffect(() => { setTerm(query); }, [query, pathname]);
    const total = getTotalItems();
    const links = [{ name: 'Alle Produkte', path: '/produkte' },
        ...categories.map(c => ({ name: c.name, path: categoryPath(c.slug) }))];
    return <header className="masthead">
        <a className="skip" href="#inhalt">Zum Inhalt</a>
        <div className="wrap mast-row">
            <Link to="/" className="brand" aria-label="Zur Startseite"><img src={logo} alt="MediaMarkt Saturn" /></Link>
            <form className="search" role="search" onSubmit={e => {
                e.preventDefault();
                navigate(term.trim() ? '/produkte?q=' + encodeURIComponent(term.trim()) : '/produkte');
            }}>
                <input type="search" aria-label="Produkte suchen" placeholder="Was suchst du?" value={term} onChange={e => setTerm(e.target.value)} />
                <button aria-label="Suche starten"><Icon name="magnifying-glass" /></button>
            </form>
            <Link className="head-action" to="/kontakt" aria-label="Kontakt"><Icon name="headset" /><span>Kontakt</span></Link>
            <button className="head-action" onClick={() => onShowCart(true)} aria-label={'Warenkorb öffnen, ' + total + ' Artikel'}>
                <Icon name="bag-shopping" /><span>Warenkorb</span><b className="count">{total}</b>
            </button>
        </div>
        <nav className="nav-strip" aria-label="Sortiment"><div className="wrap nav-row">
            {links.map(({ name, path }, index) => <Link key={path} to={path} aria-current={pathname + search === path ? 'page' : undefined}>
                {index === 0 && <Icon name="bars" />}{name}</Link>)}
        </div></nav>
    </header>;
}
