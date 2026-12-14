import TodoListItem from "./TodoListItem.jsx";
import {useMemo} from "react";
import styles from './TodoList.module.css';

function TodoList({ todoList, onToggleTodo, onUpdateTodo, onDeleteTodo, dataVersion, statusFilter }) {


    const filteredTodoList = useMemo(() => {
        let filteredTodos;
        switch (statusFilter) {
            case 'completed':
                filteredTodos = todoList.filter((todo) => todo.isCompleted);
                break;
            case 'active':
                filteredTodos = todoList.filter((todo) => !todo.isCompleted);
                break;
            case 'all':
            default:
                filteredTodos = todoList;
                break;
        }

        return {
            version: dataVersion,
            todos: filteredTodos,
        };
    }, [todoList, dataVersion, statusFilter]);

    const getEmptyMessage = () => {
        switch (statusFilter) {
            case 'completed':
                return 'No completed todos yet. Complete some tasks to see them here.';
            case 'active':
                return 'No active todos. Add a todo above to get started.';
            case 'all':
            default:
                return 'Add todo above to get started.';
        }
    };

    return filteredTodoList.todos.length === 0 ? (
        <p className="status-message">{getEmptyMessage()}</p>
    ) : (
        <ul className={styles.list}>
            {filteredTodoList.todos.map((todo) => (
                <TodoListItem
                    key={todo.id}
                    todo={todo}
                    onToggleTodo={onToggleTodo}
                    onUpdateTodo={onUpdateTodo}
                    onDeleteTodo={onDeleteTodo}
                />
            ))}
        </ul>
    );
}

export default TodoList;