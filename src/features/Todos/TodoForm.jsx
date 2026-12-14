import {useRef, useState} from 'react';
import TextInputWithLabel from "../../shared/TextInputWithLabel.jsx";
import {
    MAX_TODO_TITLE_LENGTH,
    getTodoTitleError,
    isValidTodoTitle,
} from '../../utils/todoValidation.js';
import styles from './TodoForm.module.css';

function TodoForm({ onAddTodo }) {

    const inputRef = useRef(null);
    const [workingTodoTitle, setWorkingTodoTitle] = useState('');

    const titleError = workingTodoTitle.length > 0 ? getTodoTitleError(workingTodoTitle) : '';

    const handleAddTodo = (event) => {
        event.preventDefault();

        if (!isValidTodoTitle(workingTodoTitle)) return;

        onAddTodo(workingTodoTitle.trim());
        setWorkingTodoTitle('');
        inputRef.current?.focus();
    }

    return (
        <form onSubmit={handleAddTodo} className={`card ${styles.form}`} noValidate>
            <TextInputWithLabel
                elementId="todoTitle"
                labelText="New todo"
                onChange={(event) => setWorkingTodoTitle(event.target.value)}
                ref={inputRef}
                value={workingTodoTitle}
                placeholder="What needs to be done?"
                maxLength={MAX_TODO_TITLE_LENGTH}
                aria-invalid={titleError ? 'true' : 'false'}
                aria-describedby={titleError ? 'todoTitleError' : 'todoTitleHint'}
            />
            <span id="todoTitleHint" className={styles.hint}>
                {workingTodoTitle.length}/{MAX_TODO_TITLE_LENGTH}
            </span>

            {titleError && (
                <p id="todoTitleError" className={styles.error} role="alert">
                    {titleError}
                </p>
            )}

            <button type="submit" disabled={!isValidTodoTitle(workingTodoTitle)}>
                Add Todo
            </button>
        </form>
    );
}

export default TodoForm;
