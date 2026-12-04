function Navbar({ brandName, onlineCount, totalCount, isDark, onToggleDark }) {
	return (
		<nav className = "sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-700 dark:bg-slate-900/90">
			<div className = "mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
				<div className="flex items-center gap-2.5">
					<span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100">
						IT252
					</span>
					<h1 className="text-lg font-extrabold tracking-light text-slate-900 dark:text-white">
						{brandName}
					</h1>
				</div>

				<div className="flex items-center gap-3">
					<span className="rounded-full bg-emerald-100 px-3 py-1 tetx-xs font-bold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300">
						Online: {onlineCount} / {totalCount}
					</span>

					<button
						onClick={onToggleDark}
						className="cursor-pointer rounded-lg border border-slate-300 bg-slate-100 px-3 py-1 text-sm font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus:ring-slate-600 dark:focus:ring-offset-slate-900"
						>
						{isDark ? "Light Mode" : "Dark Mode"}
					</button>
				</div>
			</div>
		</nav>
	);
}

export default Navbar;