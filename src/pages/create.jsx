import React, { useEffect, useState } from 'react'
import { Col, Container, Form, Row } from 'react-bootstrap'
import { createBooking, findMovieById, getListMovies, getListUsers, increaseBooked } from '../service';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';

const Create = () => {
    const [users, setUsers] = useState([]);
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        userId: '',
        movieId: '',
        showTime: '',
        seats: '',
    });

    const fetchUsers = async () => {
        const res = await getListUsers();
        setUsers(res);
    }

    const fetchMovies = async () => {
        const res = await getListMovies();
        setMovies(res);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        const { userId, movieId, showTime, seats } = formData;
        try {
            if (userId === '' || movieId === '' || showTime === '' || parseInt(seats) <= 0) {
                setError('All fields are required and seats must be at least 1');
                return;
            }
            const movie = await findMovieById(movieId);
            console.log(movie);
            const response = await createBooking(formData);
            await increaseBooked(movieId, {
                booked: parseInt(movie.booked) + parseInt(seats)
            });
            setError(null);
            alert('Booking created successfully');
            navigate('/movies');
        } catch (error) {
            alert('Booking creation failed');
            console.log(error);
        }
    }

    useEffect(() => {
        fetchUsers();
        fetchMovies();
    }, []);

    return (
        <Container>
            <div className='text-center'>
                <h1>Create Booking</h1>
            </div>
            {error && <div className=''>
                <p className='text-danger'>{error}</p>
            </div>}
            <Row>
                <Col md={3}>
                    <Form.Select
                        aria-label='Default select example'
                        value={formData.userId}
                        onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
                    >
                        <option value="">Select User</option>
                        {users.map((user, index) => (
                            <option
                                key={index} value={user.id}>{user.name}</option>
                        ))}
                    </Form.Select>
                </Col>

                <Col md={3}>
                    <Form.Select
                        value={formData.movieId}
                        aria-label='Default select example'
                        onChange={(e) => setFormData({ ...formData, movieId: e.target.value })}
                    >
                        <option value="">Select Movie</option>
                        {movies.map((movie, index) => (
                            <option key={index} value={movie.id}>{movie.title}</option>
                        ))}
                    </Form.Select>
                </Col>

                <Col
                    md={3}>
                    <Form.Control
                        value={formData.showTime}
                        type="date" placeholder='Show Time'
                        onChange={(e) => setFormData({ ...formData, showTime: e.target.value })}
                    />
                </Col>

                <Col
                    md={2}>
                    <Form.Control
                        type="number" placeholder='Seats'
                        value={formData.seats}
                        onChange={(e) => setFormData({ ...formData, seats: e.target.value })}
                    />
                </Col>

                <Col md={1} className='text-end'>
                    <Button variant="success" onClick={handleSubmit}>Submit</Button>
                </Col>

            </Row>
        </Container>
    )
}

export default Create