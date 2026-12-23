import { Link } from 'react-router-dom';

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E6EE] p-8 text-center space-y-3">
      {Icon && (
        <div className="w-12 h-12 rounded-2xl bg-[#F1F3F8] text-[#222B5E] flex items-center justify-center mx-auto">
          <Icon className="w-6 h-6" strokeWidth={1.6} />
        </div>
      )}
      <h3 className="font-serif text-xl font-semibold text-[#121826]">{title}</h3>
      <p className="text-xs text-[#475063] max-w-xs mx-auto leading-relaxed">{description}</p>
      {(actionTo || onAction) && (
        <div className="pt-1">
          {actionTo ? (
            <Link
              to={actionTo}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#121826] text-white text-xs font-semibold hover:bg-[#1E263B] transition"
            >
              {actionLabel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#121826] text-white text-xs font-semibold hover:bg-[#1E263B] transition"
            >
              {actionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
