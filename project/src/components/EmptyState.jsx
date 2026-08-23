export default function EmptyState({ icon: Icon, title, description, actionLabel, onAction, actionTo }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {Icon && (
        <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center mb-4">
          <Icon size={36} className="text-pink-400" />
        </div>
      )}
      <h3 className="text-lg font-bold text-charcoal-800 mb-2">{title}</h3>
      {description && <p className="text-sm text-gray-500 max-w-sm mb-6">{description}</p>}
      {(actionLabel || onAction) && (
        actionTo ? (
          <a href={actionTo} className="btn-primary px-6 py-2.5 text-sm">{actionLabel}</a>
        ) : (
          <button onClick={onAction} className="btn-primary px-6 py-2.5 text-sm">{actionLabel}</button>
        )
      )}
    </div>
  );
}
