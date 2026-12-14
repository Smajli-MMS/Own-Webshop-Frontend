import { useEffect, useRef } from 'react';
import Icon from './Icon';

export default function ShopDialog({ title, children, onClose, wide = false }) {
    const dialog = useRef(null);
    useEffect(() => {
        const node = dialog.current;
        const opener = document.activeElement;
        node.showModal();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            node.close();
            document.body.style.overflow = previousOverflow;
            opener?.focus();
        };
    }, []);
    return <dialog ref={dialog} className={'dialog' + (wide ? ' dialog-wide' : '')} aria-label={title}
        onCancel={e => { e.preventDefault(); onClose(); }}
        onClick={e => { if (e.target === e.currentTarget) {
            const box = e.currentTarget.getBoundingClientRect();
            if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) onClose();
        } }}>
        <div className="dialog-head"><h2>{title}</h2><button className="round" onClick={onClose} aria-label="Schließen"><Icon name="xmark" /></button></div>
        <div className="dialog-body">{children}</div>
    </dialog>;
}
