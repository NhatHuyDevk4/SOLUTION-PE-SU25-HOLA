import axios from "axios";


const getListMovies = async () => {
    const response = await axios.get('http://localhost:9999/movies');
    return response.data;
}

const getListUsers = async () => {
    const response = await axios.get('http://localhost:9999/users');
    return response.data;
}

const getListBookings = async () => {
    const response = await axios.get('http://localhost:9999/bookings');
    return response.data;
}

const createBooking = async (booking) => {
    const response = await axios.post('http://localhost:9999/bookings', booking);
    return response.data;
}

const increaseBooked = async (movieId, data) => {
    const response = await axios.patch(`http://localhost:9999/movies/${movieId}`, data);
    return response.data;
}

const findMovieById = async (movieId) => {
    const response = await axios.get(`http://localhost:9999/movies/${movieId}`);
    return response.data;
}

export { getListMovies, getListUsers, getListBookings, createBooking, increaseBooked, findMovieById };