import axios from "axios";


const getListDepartments = async () => {
    const response = await axios.get('http://localhost:9999/departments');
    return response.data;
}

const getListEmployees = async () => {
    const response = await axios.get('http://localhost:9999/employees');
    return response.data;
}

const getListProjects = async () => {
    const response = await axios.get('http://localhost:9999/projects');
    return response.data;
}

const getListWorkOns = async () => {
    const response = await axios.get('http://localhost:9999/workons');
    return response.data;
}

const createWorkOn = async (workOnData) => {
    const response = await axios.post('http://localhost:9999/workons', workOnData);
    return response.data;
}


export { getListDepartments, getListEmployees, getListProjects, getListWorkOns, createWorkOn };