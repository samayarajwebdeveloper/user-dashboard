import axios from 'axios';

const URL = 'http://localhost:3001/users';


export const getUsers = () =>
  axios.get(URL).then(res => res.data);


export const getUser = (id) =>
  axios.get(`${URL}/${id}`).then(res => res.data);


export const addUser = (data) =>
  axios.post(URL, data).then(res => res.data);


export const updateUser = (id, data) =>
  axios.put(`${URL}/${id}`, data).then(res => res.data);


export const deleteUser = (id) =>
  axios.delete(`${URL}/${id}`).then(res => res.data);
