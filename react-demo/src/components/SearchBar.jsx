import {useRef, useEffect } from "react";

function SearchBar(){
	const inputRef = useRef(null);

	// auto focus
	useEffect(() => {
		inputRef.current?.focus();
	}, []);

	return <input ref={inputRef} type="text" placeholder="Search..." className="w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2 text-sm text-slate-900 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:ring-slate-600 dark:focus:ring-offset-slate-900" />;
}

export default SearchBar;