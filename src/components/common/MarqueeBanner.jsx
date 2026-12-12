export default function MarqueeBanner({ items }) {
    return (
        <div
            aria-label="Core backend technologies"
            className="w-full bg-red-600 text-white py-3 overflow-hidden select-none border-y border-red-700 shadow-inner"
        >
            <div className="ticker-track whitespace-nowrap flex gap-12 font-black text-xs tracking-widest uppercase">
                {items.concat(items).map((item, idx) => (
                    <span key={`${item}-${idx}`} className="flex items-center gap-6">
                        <span>{item}</span>
                        <span className="w-2 h-2 rounded-full bg-white/50 inline-block" />
                    </span>
                ))}
            </div>
        </div>
    );
}
