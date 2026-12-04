import { useState } from "react";

function AddMemberForm({ onAddMember }) {
	const [name, setName] = useState("");
	const [role, setRole] = useState("");
	const [department, setDepartment] = useState("SOCIT");
	const [error, setError] = useState("");

	function handleSubmit(e) {
		e.preventDefault();

		if(name.trim() === "" || role.trim() === "") {
			setError("Please enter a Name and Role");
			return;
		}

		onAddMember({
			id: Date.now(),
			name: name.trim(),
			role: role.trim(),
			department,
			isOnline: true,
		});

		// Reset
		setName("");
		setRole("");
		setDepartment("SOCIT");
		setError("");
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900"
			>
			<h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-900 dark:text-white">
				Add New Member
			</h2>
			<div className="flex flex-wrap items-center justify-center w-full">
				<input
					type="text"
					placeholder="Full name (e.g Juan Santos)"
					value={name}
					onChange={(e) => setName(e.target.value)}
					className="mb-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-slate-600 dark:focus:ring-offset-slate-900"
					/>

				<input
					type="text"
					placeholder="Role (e.g. Frontend Developer)"
					value={role}
					onChange={(e) => setRole(e.target.value)}
					className="mb-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-slate-600 dark:focus:ring-offset-slate-900"
					/>
				<select
					value={department}
					onChange={(e) => setDepartment(e.target.value)}
					className="mb-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-slate-600 dark:focus:ring-offset-slate-900"
					>
					<option value="SOCIT">SOCIT</option>
					<option value="SOBE">SOMA</option>
					<option value="SOE">SOE</option>
				</select>

				<button
					type="submit"
					className="cursor-pointer rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-sm font-medium text-slate-900 shadow-sm transition-colors hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus:ring-slate-600 dark:focus:ring-offset-slate-900"
					>
					+ Add Member
				</button>
			</div>

		{/*	Display ERror*/}
			{error && (<p className="mt-43 text-xs font-semibold text-rose-600 dark:text-rose-300">{error}</p> )}
		</form>
	);
}

export default AddMemberForm;