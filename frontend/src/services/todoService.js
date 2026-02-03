import api from './api';

export const getTodos = async () => {
    const response = await api.get('/todos');
    return response.data;
};

export const addTodo = async (todoData) => {
    const response = await api.post('/todos', todoData);
    return response.data;
};

export const updateTodo = async (id, updateData) => {
    const response = await api.patch(`/todos/${id}`, updateData);
    return response.data;
};

export const deleteTodo = async (id) => {
    const response = await api.delete(`/todos/${id}`);
    return response.data;
};
