import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { marketsApi, productsApi } from '../api';
import { useCart } from './CartContext';
import Icon from './Icon';
import ShopDialog from './ShopDialog';
import StockService from './StockService';
import { getProductDetails } from './productDetailsModal';
import { getProductImage, handleProductImageError } from '../utils/productImages';
import { categories, categoryOf, price } from '../utils/catalog';

function ProductPhoto({ product }) {
    return <img loading="lazy" src={getProductImage(product)} onError={handleProductImageError} alt={product.name} />;
}

function Availability({ product }) {
    const [data, setData] = useState(null);
    const [failed, setFailed] = useState(false);
    const [reservation, setReservation] = useState('');
    useEffect(() => {
        let active = true;
        marketsApi.getProductStockInAllMarkets({ productId: product.productId })
            .then(result => { if (active) setData(result); })
            .catch(() => { if (active) setFailed(true); });
        return () => { active = false; };
    }, [product.productId]);
    if (failed) return <p role="alert">Die Marktbestände konnten nicht geladen werden.</p>;
    if (!data) return <p role="status">Marktbestände werden geladen …</p>;
    return <><h3>{product.name}</h3><p>Gesamtbestand: {data.totalStock} Stück</p>
        {(data.availableInMarkets || []).map(m => <div key={m.marketId} className="market-row">
            <div><h4>{m.marketName}</h4><small>{m.location}</small></div>
            <div className="market-actions"><strong>{m.available ? m.stock + ' Stück verfügbar' : 'Nicht verfügbar'}</strong>
                {m.available && <button className="plain" onClick={() => setReservation(m.marketName)}>Reservierung testen</button>}</div>
        </div>)}{reservation && <p role="status">Demo-Reservierung für {reservation} ausgewählt.</p>}</>;
}

function Details({ product, add }) {
    const details = getProductDetails(product);
    return <><div className="detail-grid"><div className="detail-photo"><ProductPhoto product={product} /></div>
        <div><p>{details?.description || product.name}</p><p className="price">{price.format(product.price)}</p>
            <button className="btn primary" onClick={() => add(product)}><Icon name="bag-shopping" />In den Warenkorb</button>
        </div></div>
        {details && <><h3>Produktfeatures</h3><ul>{details.features.map(f => <li key={f}>{f}</li>)}</ul>
            <h3>Technische Daten</h3><dl className="specs">{Object.entries(details.specifications).map(([k, v]) =>
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p>{details.rating}</p><p>{details.warranty}</p><p>{details.delivery}</p></>}
    </>;
}

export default function MainPage() {
    const [params, setParams] = useSearchParams();
    const [products, setProducts] = useState([]);
    const [state, setState] = useState('loading');
    const [request, setRequest] = useState(0);
    const [modal, setModal] = useState(null);
    const { addToCart } = useCart();
    const selected = params.get('kategorie') || '';
    const query = (params.get('q') || '').trim();
    const sort = params.get('sort') || '';
    function filter(key, value) {
        const next = new URLSearchParams(params);
        if (value) next.set(key, value);
        else next.delete(key);
        setParams(next);
    }
    useEffect(() => {
        let active = true;
        setState('loading');
        productsApi.getAllProductsWithStock().then(data => {
            if (active) { setProducts(data); setState('ready'); }
        }).catch(() => { if (active) setState('error'); });
        return () => { active = false; };
    }, [request]);
    async function add(product) {
        try {
            const stock = await StockService.getStockByProductId(product.productId);
            addToCart({ ...product, stockQuantity: stock.stock ?? product.stockQuantity });
        } catch {
            addToCart(product);
        }
    }
    const visible = products.filter(p => (!selected || categoryOf(p) === selected) &&
        (p.name || '').toLocaleLowerCase('de').includes(query.toLocaleLowerCase('de')));
    if (sort === 'asc') visible.sort((a, b) => a.price - b.price);
    if (sort === 'desc') visible.sort((a, b) => b.price - a.price);
    return <div className="wrap page">
        <p className="crumb"><Link to="/">Startseite</Link> / Sortiment</p>
        <h1>{query ? 'Suche nach „' + query + '“' : categories.find(c => c.slug === selected)?.name || 'Alle Produkte'}</h1>
        <div className="filters" aria-label="Kategorien">{[{ slug: '', name: 'Alle' }, ...categories].map(c =>
            <button key={c.slug} aria-pressed={selected === c.slug} onClick={() => filter('kategorie', c.slug)}>{c.name}</button>)}</div>
        {state === 'loading' && <p className="notice" role="status">Produkte werden geladen …</p>}
        {state === 'error' && <div className="notice" role="alert"><p>Die Produkte konnten nicht geladen werden.</p>
            <button className="btn secondary" onClick={() => setRequest(request + 1)}>Erneut versuchen</button></div>}
        {state === 'ready' && <><div className="catalog-tools"><b>{visible.length} Artikel</b>
            <label>Sortieren <select value={sort} onChange={e => filter('sort', e.target.value)}>
                <option value="">Standard</option><option value="asc">Preis aufsteigend</option><option value="desc">Preis absteigend</option>
            </select></label></div>
            {visible.length === 0 && <div className="notice"><p>{products.length ? 'Für diese Auswahl gibt es keine Treffer.' : 'Zurzeit sind keine Produkte verfügbar.'}</p>
                {products.length > 0 && <Link className="btn secondary" to="/produkte">Alle Produkte ansehen</Link>}</div>}
            <div className="product-grid">{visible.map(p => <article className="product" key={p.productId}>
                <button className="product-photo" aria-label={'Details anzeigen für ' + p.name} onClick={() => setModal({ product: p, view: 'details' })}><ProductPhoto product={p} /></button>
                <div className="product-info"><h2><button onClick={() => setModal({ product: p, view: 'details' })}>{p.name}</button></h2>
                    <strong className="price">{price.format(p.price)}</strong>
                    <button className="market-link" onClick={() => setModal({ product: p, view: 'markets' })}><Icon name="location-dot" />Verfügbarkeit in Märkten</button>
                    <button className="btn primary" onClick={() => add(p)}><Icon name="bag-shopping" />In den Warenkorb</button>
                </div></article>)}</div>
            <button className="refresh" onClick={() => setRequest(request + 1)}><Icon name="rotate-right" /> Produkte neu laden</button>
        </>}
        {modal && <ShopDialog title={modal.view === 'details' ? modal.product.name : 'Verfügbarkeit in Märkten'} wide={modal.view === 'details'} onClose={() => setModal(null)}>
            {modal.view === 'details' ? <Details product={modal.product} add={add} /> : <Availability product={modal.product} />}
        </ShopDialog>}
    </div>;
}
