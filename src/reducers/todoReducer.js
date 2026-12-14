
export const TODO_ACTIONS = {

    FETCH_START: 'FETCH_START',
    FETCH_SUCCESS: 'FETCH_SUCCESS',
    FETCH_ERROR: 'FETCH_ERROR',

    ADD_TODO_START: 'ADD_TODO_START',
    ADD_TODO_SUCCESS: 'ADD_TODO_SUCCESS',
    ADD_TODO_ERROR: 'ADD_TODO_ERROR',

    TOGGLE_TODO_START: 'TOGGLE_TODO_START',
    TOGGLE_TODO_SUCCESS: 'TOGGLE_TODO_SUCCESS',
    TOGGLE_TODO_ERROR: 'TOGGLE_TODO_ERROR',

    UPDATE_TODO_START: 'UPDATE_TODO_START',
    UPDATE_TODO_SUCCESS: 'UPDATE_TODO_SUCCESS',
    UPDATE_TODO_ERROR: 'UPDATE_TODO_ERROR',

    DELETE_TODO_START: 'DELETE_TODO_START',
    DELETE_TODO_SUCCESS: 'DELETE_TODO_SUCCESS',
    DELETE_TODO_ERROR: 'DELETE_TODO_ERROR',

    SET_SORT: 'SET_SORT',
    SET_FILTER: 'SET_FILTER',
    CLEAR_ERROR: 'CLEAR_ERROR',
    CLEAR_FILTER_ERROR: 'CLEAR_FILTER_ERROR',
    RESET_FILTERS: 'RESET_FILTERS',
};

export const initialTodoState = {
    todoList: [],
    error: '',
    filterError: '',
    isTodoListLoading: false,
    sortBy: 'createdAt',
    sortDirection: 'desc',
    filterTerm: '',
    dataVersion: 0,
    hasNextPage: false,
};

export function todoReducer(state, action) {

    switch (action.type) {

        case TODO_ACTIONS.FETCH_START:
            return {
                ...state,
                isTodoListLoading: true,
                error: '',
                filterError: '',
            };

        case TODO_ACTIONS.FETCH_SUCCESS:
            return {
                ...state,
                isTodoListLoading: false,
                todoList: action.payload.todos,
                hasNextPage: action.payload.hasNextPage,
                filterError: '',
            };

        case TODO_ACTIONS.FETCH_ERROR:
            return {
                ...state,
                isTodoListLoading: false,
                hasNextPage: false,
                ...(action.payload.isFilterError
                    ? { filterError: action.payload.message }
                    : { error: action.payload.message }),
            };


        case TODO_ACTIONS.ADD_TODO_START:
            return {
                ...state,
                todoList: [action.payload.todo, ...state.todoList],
            };

        case TODO_ACTIONS.ADD_TODO_SUCCESS:
            return {
                ...state,
                todoList: state.todoList.map(todo =>
                    todo.id === action.payload.tempId ? action.payload.savedTodo : todo
                ),
                dataVersion: state.dataVersion + 1,
            };

        case TODO_ACTIONS.ADD_TODO_ERROR:
            return {
                ...state,
                todoList: state.todoList.filter(todo => todo.id !== action.payload.tempId),
                error: action.payload.message,
            };

        case TODO_ACTIONS.TOGGLE_TODO_START:
            return {
                ...state,
                todoList: state.todoList.map(todo =>
                    todo.id === action.payload.id
                        ? { ...todo, isCompleted: action.payload.isCompleted }
                        : todo
                ),
            };

        case TODO_ACTIONS.TOGGLE_TODO_SUCCESS:
            return {
                ...state,
                dataVersion: state.dataVersion + 1,
            };

        case TODO_ACTIONS.TOGGLE_TODO_ERROR:
            return {
                ...state,
                todoList: state.todoList.map(todo =>
                    todo.id === action.payload.originalTodo.id ? action.payload.originalTodo : todo
                ),
                error: action.payload.message,
            };


        case TODO_ACTIONS.UPDATE_TODO_START:
            return {
                ...state,
                todoList: state.todoList.map(todo =>
                    todo.id === action.payload.editedTodo.id ? { ...action.payload.editedTodo } : todo
                ),
            };

        case TODO_ACTIONS.UPDATE_TODO_SUCCESS:
            return {
                ...state,
                dataVersion: state.dataVersion + 1,
            };

        case TODO_ACTIONS.UPDATE_TODO_ERROR:
            return {
                ...state,
                todoList: state.todoList.map(todo =>
                    todo.id === action.payload.originalTodo.id ? action.payload.originalTodo : todo
                ),
                error: action.payload.message,
            };


        case TODO_ACTIONS.DELETE_TODO_START:
            return {
                ...state,
                todoList: state.todoList.filter(todo => todo.id !== action.payload.id),
            };

        case TODO_ACTIONS.DELETE_TODO_SUCCESS:
            return {
                ...state,
                dataVersion: state.dataVersion + 1,
            };

        case TODO_ACTIONS.DELETE_TODO_ERROR: {
            const restoredList = [...state.todoList];
            restoredList.splice(action.payload.index, 0, action.payload.originalTodo);
            return {
                ...state,
                todoList: restoredList,
                error: action.payload.message,
            };
        }


        case TODO_ACTIONS.SET_SORT:
            return {
                ...state,
                sortBy: action.payload.sortBy,
                sortDirection: action.payload.sortDirection,
            };

        case TODO_ACTIONS.SET_FILTER:
            return {
                ...state,
                filterTerm: action.payload.filterTerm,
            };

        case TODO_ACTIONS.CLEAR_ERROR:
            return { ...state, error: '' };

        case TODO_ACTIONS.CLEAR_FILTER_ERROR:
            return { ...state, filterError: '' };

        case TODO_ACTIONS.RESET_FILTERS:
            return {
                ...state,
                filterTerm: '',
                sortBy: 'createdAt',
                sortDirection: 'desc',
                filterError: '',
            };

        default:
            throw new Error(`Unknown action type: ${action.type}`);
    }
}