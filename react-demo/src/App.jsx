import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import AddMemberForm from "./components/AddMemberForm.jsx";
import MemberCard from "./components/MemberCard.jsx";
import SearchBar from "./components/SearchBar.jsx";

function App() {
	const [members, setMembers] = useState([
		{
			id: 1,
			name: "Juan Santos",
			role: "Frontend Developer",
			department: "SOCIT",
			isOnline: true,
		},
		{
			id: 2,
			name: "Maria Garcia",
			role: "Backend Developer",
			department: "SOCIT",
			isOnline: false,
		},
		{
			id: 3,
			name: "Pedro Martinez",
			role: "UI/UX Designer",
			department: "SOCIT",
			isOnline: true,
		}
	]);

	const [searchQuery, setSearchQuery] = useState("");
	const [showOnlineOnly, setShowOnlineOnly] = useState(false);
	const [isDark, setIsDark] = useState(false);

// 	statehanlders
	function handleAddMember(newMember) {
		setMembers([newMember, ...members]);
	}

	function handleToggleStatus(targetId) {
		setMembers(
			members.map((member) =>
				member.id === targetId
					? { ...member, isOnline: !member.isOnline }
					: member
			)
		);
	}

	function handleDeleteMember(targetId) {
		setMembers(members.filter((member) => member.id !== targetId));
	}

// 	Derived State
	const onlineCount = members.filter((m) => m.isOnline).length;

	const visibleMembers = members.filter((member) => {
		const query = searchQuery.toLowerCase().trim();
		const matchesSearch =
			member.name.toLowerCase().includes(query) ||
			member.role.toLowerCase().includes(query) ||
			member.department.toLowerCase().includes(query);

		const matchesOnline = showOnlineOnly ? member.isOnline : true;
		return matchesSearch && matchesOnline;
	});

	return (
		<div className={isDark ? "dark" : ""}>
			<div className="min-h-screen bg-slate-50 dark:bg-slate-950">
				<Navbar
					brandName="IT252 Members"
					onlineCount={onlineCount}
					totalCount={members.length}
					isDark={isDark}
					onToggleDark={() => setIsDark(!isDark)}
				/>

				<SearchBar/>

				<main className="mx-auto max-w-5xl px-6 py-8">
					<AddMemberForm onAddMember={handleAddMember} />

					<div className="mt-6 flex items-center justify-between gap-4">
						<input
							type="text"
							placeholder="Search by name, role, or department"
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className="flex-1 rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-slate-600 dark:focus:ring-offset-slate-900"
						/>

						<label className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-white">
							<input
								type="checkbox"
								checked={showOnlineOnly}
								onChange={(e) => setShowOnlineOnly(e.target.checked)}
								className="h-4 w-4 rounded border border-slate-300 bg-white text-blue-600 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:focus:ring-blue-500"
							/>
							Show Online Only
						</label>
					</div>

					<div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-x-6 gap-y-8">
						{visibleMembers.map((member) => (
							<MemberCard
								key={member.id}
								id={member.id}
								name={member.name}
								role={member.role}
								department={member.department}
								isOnline={member.isOnline}
								onToggleStatus={handleToggleStatus}
								onDelete={handleDeleteMember}
							/>
						))}
					</div>
				</main>
			</div>

		</div>
	)
}

export default App;