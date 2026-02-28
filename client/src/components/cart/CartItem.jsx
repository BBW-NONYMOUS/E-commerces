import { formatCurrency } from '../../utils/formatCurrency.js';

function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <article className="card-surface rounded-2xl p-3">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3">
          {item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.name}
              className="h-14 w-14 rounded-xl border border-[#d6c6aa] object-cover"
              loading="lazy"
            />
          ) : (
            <div className="grid h-14 w-14 place-items-center rounded-xl border border-[#d6c6aa] bg-amber-50 text-xs text-slate-500">
              Item
            </div>
          )}

          <div className="min-w-0">
            <h4 className="m-0 truncate text-sm font-semibold text-slate-900">{item.name}</h4>
            <p className="m-0 mt-1 text-sm text-slate-600">
              {formatCurrency(item.price)} x {item.quantity}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="focus-ring rounded-lg border border-[#d6c6aa] px-2 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-100"
          onClick={() => onRemove(item.id)}
        >
          Remove
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          className="focus-ring grid h-7 w-7 place-items-center rounded-full border border-[#d6c6aa] bg-white text-sm font-semibold text-slate-700"
          onClick={() => onDecrement(item.id)}
        >
          -
        </button>
        <span className="w-5 text-center text-sm font-medium text-slate-700">{item.quantity}</span>
        <button
          type="button"
          className="focus-ring grid h-7 w-7 place-items-center rounded-full border border-[#d6c6aa] bg-white text-sm font-semibold text-slate-700"
          onClick={() => onIncrement(item.id)}
        >
          +
        </button>
      </div>
    </article>
  );
}

export default CartItem;
