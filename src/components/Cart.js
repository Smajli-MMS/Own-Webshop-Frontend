import { useState } from 'react';
import { useCart } from './CartContext';
import Checkout from './Checkout';
import ShopDialog from './ShopDialog';
import Icon from './Icon';
import { getProductImage, handleProductImageError } from '../utils/productImages';
import { price } from '../utils/catalog';

export default function Cart({ onClose }) {
    const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems,
        startCheckout, isCheckingOut, cancelCheckout } = useCart();
    const [confirmClear, setConfirmClear] = useState(false);
    const [receipt, setReceipt] = useState('');
    const close = () => { if (isCheckingOut) cancelCheckout(); onClose(); };
    const title = receipt ? 'Bestellung abgeschlossen' : isCheckingOut ? 'Zur Kasse' : 'Dein Warenkorb';
    return <ShopDialog title={title} onClose={close} wide={isCheckingOut}>
        {receipt ? <div className="empty-cart"><Icon name="circle-check" /><h3>Danke für deine Testbestellung!</h3><p>Bestellnummer {receipt}</p>
            <button className="btn primary" onClick={close}>Weiter einkaufen</button></div>
        : isCheckingOut ? <Checkout onSuccess={setReceipt} />
        : !cartItems.length ? <div className="empty-cart"><Icon name="bag-shopping" /><h3>Dein Warenkorb ist leer.</h3>
            <button className="btn primary" onClick={close}>Weiter einkaufen</button></div>
        : <><p>{getTotalItems()} Artikel</p>{cartItems.map(item => {
            const stock = item.stockQuantity ?? item.stock ?? 0;
            return <div key={item.productId} className="cart-line">
                <img src={getProductImage(item)} alt={item.name} onError={handleProductImageError} />
                <div><h3>{item.name}</h3><small>{price.format(item.price)} pro Stück · {stock} verfügbar</small>
                    <div className="stepper">
                        <button aria-label={'Menge verringern für ' + item.name} disabled={item.quantity <= 1} onClick={() => updateQuantity(item.productId, item.quantity - 1)}>−</button>
                        <input type="number" min="1" max={Math.min(99, stock)} value={item.quantity} aria-label={'Menge für ' + item.name}
                            onChange={e => { const n = e.target.valueAsNumber; if (Number.isInteger(n) && n >= 1 && n <= Math.min(99, stock)) updateQuantity(item.productId, n); }} />
                        <button aria-label={'Menge erhöhen für ' + item.name} disabled={item.quantity >= Math.min(99, stock)} onClick={() => updateQuantity(item.productId, item.quantity + 1)}>+</button>
                    </div></div>
                <div className="line-end"><button className="round" aria-label={item.name + ' entfernen'} onClick={() => removeFromCart(item.productId)}><Icon name="trash-can" /></button>
                    <strong>{price.format(item.price * item.quantity)}</strong></div>
            </div>;
        })}
        <div className="totals"><span>Versandkosten</span><span>Kostenlos</span><strong>Gesamtsumme</strong><strong>{price.format(getTotalPrice())}</strong></div>
        <div className="actions"><button className="btn primary" onClick={startCheckout}>Zur Kasse <Icon name="arrow-right" /></button>
            <button className="btn secondary" onClick={close}>Weiter einkaufen</button>
            <button className="plain" onClick={() => { if (confirmClear) clearCart(); setConfirmClear(!confirmClear); }}>{confirmClear ? 'Wirklich leeren?' : 'Warenkorb leeren'}</button></div></>}
    </ShopDialog>;
}
