function AboutPage() {
    return (
        <section className="card">
            <h2>About Todo List</h2>
            <p>A simple app to keep track of your daily tasks.</p>

            <h3>Features</h3>
            <ul>
                <li>Add, edit, complete and delete todos</li>
                <li>Sort by date or title, search by text</li>
                <li>Filter by status: all, active, completed</li>
                <li>User accounts with login and logout</li>
            </ul>

            <h3>Technologies</h3>
            <ul>
                <li>React (useReducer, useContext, useMemo)</li>
                <li>React Router</li>
                <li>Vite</li>
            </ul>
        </section>
    );
}

export default AboutPage;