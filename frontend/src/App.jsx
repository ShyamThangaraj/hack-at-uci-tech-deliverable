import "./App.css";
import {useState, useEffect} from "react";
import QuoteCard from "./QuoteCard";
import quotebookLogo from "./quotebook.png";

function App() {
	const [quotes, setQuotes] = useState([]);
	const [age, setAge] = useState("all");

	async function fetchQuotes(selectedAge){
		const response = await fetch(`/api/quotes?age=${selectedAge}`);
		const data = await response.json();
		setQuotes(data);
	}

	useEffect(() => {
		fetchQuotes(age);
	}, [age]);

	async function handleSubmit(event){
		event.preventDefault();

		const formData = new FormData(event.target);
		const response = await fetch("/api/quote", {
			method: "POST",
			body: formData,
		});

		const newQuote = await response.json();

		setQuotes([...quotes, newQuote]);
		event.target.reset();
	}

	return (
		<div className="App">
			{/* TODO: include an icon for the quote book */}
			<img src={quotebookLogo} alt="Quotebook logo" className="logo"/>
			<h1>Hack at UCI Tech Deliverable</h1>

			<h2>Submit a quote</h2>
			{/* TODO: implement custom form submission logic to not refresh the page */}
			<form onSubmit={handleSubmit}>
				<label htmlFor="input-name">Name</label>
				<input type="text" name="name" id="input-name" required />
				<label htmlFor="input-message">Quote</label>
				<input type="text" name="message" id="input-message" required />
				<button type="submit">Submit</button>
			</form>

			<h2>Previous Quotes</h2>
			<label htmlFor="age-filter">Show quotes from:</label>
			<select
				id = "age-filter"
				value={age}
				onChange={(e) => setAge(e.target.value)}
			>
				<option value="all">All time</option>
				<option value="year">Last year</option>
				<option value="month">Last month</option>
				<option value="week">Last week</option>
			</select>
			{/* TODO: Display the actual quotes from the database */}
			<div className="quotes-list">
				{quotes.map((quote, index) => (
					<QuoteCard
						key={index}
						name={quote.name}
						message={quote.message}
						time={quote.time}
					/>
				))}
			</div>
		</div>
	);
}

export default App;
