import { useEffect, useState } from 'react';
import CheckoutForm from '../checkout/CheckoutForm.jsx';
import { formatCurrency } from '../../utils/formatCurrency.js';
import CartItem from './CartItem.jsx';

function CartPanel({
  isOpen,
  items,
  subtotal,
  itemCount,
  onClose,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
  onPlaceOrder,
}) {
  const [step, setStep] = useState('cart');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setStep('cart');
      setIsSubmitting(false);
      setSubmitError('');
      setOrderId('');
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleCheckoutSubmit = async (customer) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const newOrderId = await onPlaceOrder(customer);
      setOrderId(newOrderId);
      setStep('success');
    } catch (submissionError) {
      setSubmitError(
        submissionError instanceof Error ? submissionError.message : 'Could not place the order.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />

      <aside
        className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-[460px] flex-col border-l border-[#d6c6aa] bg-[#fffaf1] shadow-2xl shadow-slate-900/25"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <header className="flex items-center justify-between border-b border-[#d6c6aa] px-4 py-4">
          <h2 className="text-lg font-semibold text-slate-900">Your Cart</h2>
          <button
            type="button"
            className="focus-ring rounded-lg border border-[#d6c6aa] bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            onClick={onClose}
          >
            Close
          </button>
        </header>

        {step === 'cart' && (
          <>
            <section className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
              {!items.length && (
                <div className="rounded-2xl border border-dashed border-[#d6c6aa] bg-white/70 p-5 text-center text-slate-600">
                  <p>Your cart is empty. Add a product to get started.</p>
                </div>
              )}

              {items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrement={onIncrement}
                  onDecrement={onDecrement}
                  onRemove={onRemove}
                />
              ))}
            </section>

            <footer className="card-surface mx-4 mb-4 flex flex-col gap-3 rounded-2xl p-4">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span className="font-medium">Items</span>
                <strong className="text-slate-900">{itemCount}</strong>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span className="font-medium">Subtotal</span>
                <strong className="text-slate-900">{formatCurrency(subtotal)}</strong>
              </div>

              <div className="grid gap-2">
                <button
                  type="button"
                  className="focus-ring inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={!items.length}
                  onClick={() => setStep('checkout')}
                >
                  Proceed to checkout
                </button>
                <button
                  type="button"
                  className="focus-ring inline-flex items-center justify-center rounded-xl border border-teal-700 px-4 py-2.5 text-sm font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={!items.length}
                  onClick={onClear}
                >
                  Clear cart
                </button>
              </div>
            </footer>
          </>
        )}

        {step === 'checkout' && (
          <section className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Checkout</h3>
              <button
                type="button"
                className="focus-ring rounded-lg border border-[#d6c6aa] bg-white px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                onClick={() => setStep('cart')}
              >
                Back
              </button>
            </div>

            {submitError && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                {submitError}
              </div>
            )}

            <CheckoutForm isSubmitting={isSubmitting} onSubmit={handleCheckoutSubmit} />
          </section>
        )}

        {step === 'success' && (
          <section className="flex flex-1 flex-col gap-3 p-4">
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-emerald-800">
              <h3 className="text-lg font-semibold">Order placed</h3>
              <p>Your order was submitted to Firestore successfully.</p>
              <p>Order ID: {orderId}</p>
            </div>
            <button
              type="button"
              className="focus-ring inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
              onClick={onClose}
            >
              Done
            </button>
          </section>
        )}
      </aside>
    </>
  );
}

export default CartPanel;
