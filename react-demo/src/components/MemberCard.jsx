function MemberCard({
						id,
						name,
						role,
						department,
						isOnline,
						onToggleStatus,
						onDelete,
					}) {
	return (
		<article className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900">
			<div>
				<div className="mb-2 flex items-center gap-2">
					<div>
						<h2 className="text-base font-bold tracking-light text-slate-900 dark:text-white">
							{name}
						</h2>
						<p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
							{role} - {department}
						</p>
					</div>

					<span
						className={`shrnk-0 rounded-full px-2.5 text-xs font-bold ${isOnline
							? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
							: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
						}`}
						>
						{isOnline ? "Online" : "Offline"}
					</span>
				</div>
			</div>

			<div className="flex gap-2">
				<button
					onClick={() => onToggleStatus(id)}
					className="flex-1 cursor-pointer rounded-lg border border-slate-300 bg-slate-100 px-3 py-1 text-sm font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus:ring-slate-600 dark:focus:ring-offset-slate-900"
					>
					{isOnline ? "Set Offline" : "Set Online"}
				</button>

				<button
					onClick={() => onDelete(id)}
					className="flex-1 cursor-pointer rounded-lg border border-red-300 bg-red-100 px-3 py-1 text-sm font-medium text-red-900 shadow-sm transition-colors hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 dark:border-red-700 dark:bg-red-800 dark:text-red-100 dark:hover:bg-red-700 dark:focus:ring-red-600 dark:focus:ring-offset-red-900"
					>
					Delete
				</button>
			</div>
		</article>
		);
	}

	export default MemberCard;