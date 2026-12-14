import { useState } from 'react';
import TextInputWithLabel from '../../../shared/TextInputWithLabel.jsx';
import {
    MAX_TODO_TITLE_LENGTH,
    isValidTodoTitle,
} from '../../../utils/todoValidation.js';
import styles from './TodoListItem.module.css';

function TodoListItem({ todo, onToggleTodo, onUpdateTodo, onDeleteTodo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [workingTitle, setWorkingTitle] = useState(todo.title);

    const handleStartEdit = () => {
        setWorkingTitle(todo.title);
        setIsEditing(true);
    };

    const handleCancel = () => {
        setWorkingTitle(todo.title);
        setIsEditing(false);
    };

    const handleUpdate = (event) => {
        event.preventDefault();
        if (!isValidTodoTitle(workingTitle)) return;

        onUpdateTodo({
            ...todo,
            title: workingTitle.trim(),
        });
        setIsEditing(false);
    };

    const handleDelete = () => {
        if (window.confirm(`Delete "${todo.title}"? This cannot be undone.`)) {
            onDeleteTodo(todo.id);
        }
    };

    const itemClass = todo.isCompleted
        ? `${styles.item} ${styles.completed}`
        : styles.item;

    return (
        <li className={itemClass}>
            {isEditing ? (
                <form onSubmit={handleUpdate} className={styles.editForm}>
                    <TextInputWithLabel
                        elementId={`edit-${todo.id}`}
                        labelText="Edit todo"
                        value={workingTitle}
                        onChange={(event) => setWorkingTitle(event.target.value)}
                        maxLength={MAX_TODO_TITLE_LENGTH}
                        aria-invalid={isValidTodoTitle(workingTitle) ? 'false' : 'true'}
                        autoFocus
                    />
                    <button type="button" className="button-secondary" onClick={handleCancel}>
                        Cancel
                    </button>
                    <button type="submit" disabled={!isValidTodoTitle(workingTitle)}>
                        Save
                    </button>
                </form>
            ) : (
                <>
                    <input
                        type="checkbox"
                        id={`checkbox-${todo.id}`}
                        className={styles.checkbox}
                        checked={todo.isCompleted}
                        onChange={() => onToggleTodo(todo.id)}
                        aria-label={`Mark "${todo.title}" as ${todo.isCompleted ? 'active' : 'completed'}`}
                    />
                    <span className={styles.title}>{todo.title}</span>
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={handleStartEdit}
                        aria-label={`Edit "${todo.title}"`}
                    >
                        Edit
                    </button>
                    <button
                        type="button"
                        className="button-danger"
                        onClick={handleDelete}
                        aria-label={`Delete "${todo.title}"`}
                    >
                        Delete
                    </button>
                </>
            )}
        </li>
    );
}

export default TodoListItem;
