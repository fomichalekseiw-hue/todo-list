import { useEffect, useReducer } from 'react';
import { todoReducer, initialTodoState, TODO_ACTIONS } from '../reducers/todoReducer.js';
import TodoList from '../features/Todos/TodoList/TodoList.jsx';
import TodoForm from '../features/Todos/TodoForm.jsx';
import SortBy from "../shared/SortBy.jsx";
import useDebounce from "../utils/useDebounce.js";
import FilterInput from "../shared/FilterInput.jsx";
import {useAuth} from "../contexts/AuthContext.jsx";
import { useSearchParams } from 'react-router';
import StatusFilter from '../shared/StatusFilter.jsx';
import styles from './TodosPage.module.css';

function TodosPage() {
    const { token } = useAuth();

    const [searchParams, setSearchParams] = useSearchParams();

    const statusFilter = searchParams.get('status') || 'all';
    const pageParam = parseInt(searchParams.get('page') ?? '0', 10);
    const limitParam = parseInt(searchParams.get('limit') ?? '10', 10);
    const page = Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0;
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 10;

    const [state, dispatch] = useReducer(todoReducer, initialTodoState);
    const {
        todoList,
        error,
        filterError,
        isTodoListLoading,
        sortBy,
        sortDirection,
        filterTerm,
        dataVersion,
        hasNextPage,
    } = state;

    const debouncedFilterTerm = useDebounce(filterTerm, 300);

    const handleFilterChange = (newTerm) => {
        dispatch({ type: TODO_ACTIONS.SET_FILTER, payload: { filterTerm: newTerm } });
    };

    useEffect(() => {
        async function fetchTodos() {
            dispatch({ type: TODO_ACTIONS.FETCH_START });

            try {
                const paramsObject = {
                    sortBy,
                    sortDirection,
                    page: String(page+1),
                    limit: String(limit),
                };
                if (debouncedFilterTerm) {
                    paramsObject.find = debouncedFilterTerm;
                }
                const params = new URLSearchParams(paramsObject);

                const response = await fetch(`/api/tasks?${params}`, {
                    headers: {
                        'X-CSRF-TOKEN': token,
                    },
                    credentials: 'include',
                });

                if (response.status === 401) {
                    throw new Error('unauthorized');
                }

                if (response.status === 404) {
                    dispatch({
                        type: TODO_ACTIONS.FETCH_SUCCESS,
                        payload: { todos: [], hasNextPage: false },
                    });
                    return;
                }

                if (!response.ok) {
                    throw new Error('Failed to fetch todos');
                }

                const data = await response.json();
                dispatch({
                    type: TODO_ACTIONS.FETCH_SUCCESS,
                    payload: {
                        todos: data.tasks,
                        hasNextPage: data.pagination?.hasNext ?? false,
                    } });

            } catch (error) {
                const isFilterError =
                    !!debouncedFilterTerm || sortBy !== 'createdAt' || sortDirection !== 'desc';

                dispatch({
                    type: TODO_ACTIONS.FETCH_ERROR,
                    payload: {
                        message: isFilterError
                            ? `Error filtering/sorting todos: ${error.message}`
                            : `Error fetching todos: ${error.message}`,
                        isFilterError,
                    },
                });
            }
        }

        if (token) {
            fetchTodos();
        }
    }, [token, sortBy, sortDirection, debouncedFilterTerm, page, limit]);

    async function addTodo(todoTitle) {
        const tempId = Date.now();

        const newTodo = {
            id: tempId,
            title: todoTitle,
            isCompleted: false,
        };

        dispatch({ type: TODO_ACTIONS.ADD_TODO_START, payload: { todo: newTodo } });

        try {
            const response = await fetch('/api/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                body: JSON.stringify({
                    title: newTodo.title,
                    isCompleted: newTodo.isCompleted,
                }),
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Failed to add todo');
            }

            const savedTodo = await response.json();

            dispatch({ type: TODO_ACTIONS.ADD_TODO_SUCCESS, payload: { tempId, savedTodo } });

        } catch (error) {
            dispatch({
                type: TODO_ACTIONS.ADD_TODO_ERROR,
                payload: { tempId, message: `Error adding todo: ${error.message}` },
            });
        }
    }

    async function toggleTodo(id) {
        const originalTodo = todoList.find(todo => todo.id === id);

        if (!originalTodo) return;

        const isCompleted = !originalTodo.isCompleted;

        dispatch({ type: TODO_ACTIONS.TOGGLE_TODO_START, payload: { id, isCompleted } });

        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                body: JSON.stringify({ isCompleted }),
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Failed to update todo status');
            }
            dispatch({ type: TODO_ACTIONS.TOGGLE_TODO_SUCCESS });

        } catch (error) {
            dispatch({
                type: TODO_ACTIONS.TOGGLE_TODO_ERROR,
                payload: { originalTodo, message: `Error updating todo status: ${error.message}` },
            });
        }
    }

    async function deleteTodo(id) {
        const index = todoList.findIndex(todo => todo.id === id);

        if (index === -1) return;

        const originalTodo = todoList[index];

        dispatch({ type: TODO_ACTIONS.DELETE_TODO_START, payload: { id } });

        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'DELETE',
                headers: {
                    'X-CSRF-TOKEN': token,
                },
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Failed to delete todo');
            }
            dispatch({ type: TODO_ACTIONS.DELETE_TODO_SUCCESS });

        } catch (error) {
            dispatch({
                type: TODO_ACTIONS.DELETE_TODO_ERROR,
                payload: { originalTodo, index, message: `Error deleting todo: ${error.message}` },
            });
        }
    }

    async function updateTodo(editedTodo) {
        const originalTodo = todoList.find(
            todo => todo.id === editedTodo.id
        );

        if (!originalTodo) return;

        dispatch({ type: TODO_ACTIONS.UPDATE_TODO_START, payload: { editedTodo } });

        try {
            const response = await fetch(`/api/tasks/${editedTodo.id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': token,
                },
                body: JSON.stringify({
                    title: editedTodo.title,
                    isCompleted: editedTodo.isCompleted
                }),
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Failed to update todo');
            }
            dispatch({ type: TODO_ACTIONS.UPDATE_TODO_SUCCESS });

        } catch (error) {
            dispatch({
                type: TODO_ACTIONS.UPDATE_TODO_ERROR,
                payload: { originalTodo, message: `Error updating todo: ${error.message}` },
            });
        }
    }

    const handlePageChange = (nextPage) => {
        const safePage = Math.max(0, nextPage);
        const nextParams = new URLSearchParams(searchParams);
        nextParams.set('page', String(safePage));
        nextParams.set('limit', String(limit));
        setSearchParams(nextParams);
    };

    return (
        <section>
            <h2>My Todos</h2>

            {error && (
                <div className="alert" role="alert">
                    <p>{error}</p>
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_ERROR })}
                    >
                        Clear Error
                    </button>
                </div>
            )}

            {filterError && (
                <div className="alert" role="alert">
                    <p>{filterError}</p>
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_FILTER_ERROR })}
                    >
                        Clear Filter Error
                    </button>
                    <button
                        type="button"
                        onClick={() => dispatch({ type: TODO_ACTIONS.RESET_FILTERS })}
                    >
                        Reset Filters
                    </button>
                </div>
            )}

            <TodoForm onAddTodo={addTodo} />

            <div className={styles.toolbar}>
                <SortBy
                    sortBy={sortBy}
                    sortDirection={sortDirection}
                    onSortByChange={(newSortBy) =>
                        dispatch({
                            type: TODO_ACTIONS.SET_SORT,
                            payload: { sortBy: newSortBy, sortDirection },
                        })
                    }
                    onSortDirectionChange={(newDirection) =>
                        dispatch({
                            type: TODO_ACTIONS.SET_SORT,
                            payload: { sortBy, sortDirection: newDirection },
                        })
                    }
                />
                <StatusFilter />
                <FilterInput
                    filterTerm={filterTerm}
                    onFilterChange={handleFilterChange}
                />
            </div>

            {isTodoListLoading && (
                <p className="status-message" aria-live="polite">Loading todos...</p>
            )}

            <TodoList
                todoList={todoList}
                onToggleTodo={toggleTodo}
                onDeleteTodo={deleteTodo}
                onUpdateTodo={updateTodo}
                dataVersion={dataVersion}
                statusFilter={statusFilter}
            />

            {(page > 0 || hasNextPage) && (
                <nav className={styles.pagination} aria-label="Pagination">
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={() => handlePageChange(page - 1)}
                        disabled={page === 0 || isTodoListLoading}
                    >
                        Previous
                    </button>
                    <span>Page {page + 1}</span>
                    <button
                        type="button"
                        className="button-secondary"
                        onClick={() => handlePageChange(page + 1)}
                        disabled={!hasNextPage || isTodoListLoading}
                    >
                        Next
                    </button>
                </nav>
            )}
        </section>
    );
}

export default TodosPage;
