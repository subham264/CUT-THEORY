import { X, ShoppingBag, ArrowUpRight, Minus, Plus } from "lucide-react";

export default function CartDrawer({ open, items, onClose, onIncrease, onDecrease, onRemove }) {
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.product.price, 0);

  return (
    <aside
      className={`drawer ${open ? "open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      aria-hidden={!open}
      inert={open ? undefined : true}
    >
      <div className="drawer-head">
        <span>YOUR BAG ({count})</span>
        <button aria-label="Close shopping bag" onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="empty-cart">
          <ShoppingBag size={38} strokeWidth={1} />
          <h3>YOUR BAG IS EMPTY.</h3>
          <p>Something good is waiting for you.</p>
          <button className="dark-button" onClick={onClose}>
            DISCOVER THE COLLECTION <ArrowUpRight size={24} />
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={`${item.product.id}-${item.size}`}>
                <img
                  alt={item.product.name}
                  src={item.product.modelImage ?? item.product.image}
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.parentElement.style.background = item.product.colorHex;
                  }}
                />
                <div>
                  <small>{item.product.type}</small>
                  <h3>{item.product.name}</h3>
                  <p>
                    SIZE {item.size} / {item.product.color}
                  </p>
                  <strong>${item.product.price}</strong>
                  <div className="quantity">
                    <button
                      aria-label={`Decrease ${item.product.name} quantity`}
                      disabled={item.quantity <= 1}
                      onClick={() => onDecrease(item.product.id, item.size)}
                    >
                      <Minus size={14} />
                    </button>
                    <span aria-live="polite">{item.quantity}</span>
                    <button
                      aria-label={`Increase ${item.product.name} quantity`}
                      onClick={() => onIncrease(item.product.id, item.size)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button className="remove" onClick={() => onRemove(item.product.id, item.size)}>
                    REMOVE
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-foot">
            <div>
              <span>SUBTOTAL</span>
              <strong>${subtotal}</strong>
            </div>
            <small>CONCEPT STORE · NO PAYMENT WILL BE TAKEN</small>
            <button className="dark-button">
              REVIEW ORDER <ArrowUpRight size={24} />
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
