export const MAX_TODO_TITLE_LENGTH = 100;

export function getTodoTitleError(title) {
    const trimmed = title.trim();
    if (!trimmed) {
        return 'Please enter a todo title.';
    }
    if (trimmed.length > MAX_TODO_TITLE_LENGTH) {
        return `Todo title must be ${MAX_TODO_TITLE_LENGTH} characters or fewer.`;
    }
    return '';
}

export function isValidTodoTitle(title) {
    return getTodoTitleError(title) === '';
}