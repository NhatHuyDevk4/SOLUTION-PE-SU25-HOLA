import React, { useEffect, useState } from 'react'
import { Col, Container, Form, Row } from 'react-bootstrap'
import { getListMovies } from '../service';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from 'react-router-dom';


const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [allMovies, setAllMovies] = useState([]);
    const [selectFilterGenre, setSelectFilterGenre] = useState([]);
    const [selectFilterReleaseYear, setSelectFilterReleaseYear] = useState([]);


    const [selectedGenre, setSelectedGenre] = useState('');
    const [selectedReleaseYear, setSelectedReleaseYear] = useState('');
    const [search, setSearch] = useState('');

    const navigate = useNavigate();

    const fetchMovies = async () => {
        const res = await getListMovies();
        console.log(res);
        const sorted = res.sort((a, b) => b.rating - a.rating);
        const uniqueGenre = [...new Set(res.map(movies => movies.genre))];
        const uniqueReleaseYear = [...new Set(res.map(movies => movies.releaseYear))];
        console.log(uniqueGenre);
        setSelectFilterGenre(uniqueGenre);
        setSelectFilterReleaseYear(uniqueReleaseYear);
        setAllMovies(sorted);
        setMovies(sorted);
    }

    useEffect(() => {
        fetchMovies();
    }, []);


    // Filter theo genre và release year và search

    useEffect(() => {
        const filteredMovies = allMovies.filter(movie =>
            (selectedGenre ? movie.genre.includes(selectedGenre) : true) &&
            (selectedReleaseYear ? movie.releaseYear === parseInt(selectedReleaseYear) : true) &&
            (search ? movie.title.toLowerCase().startsWith(search.toLowerCase()) : true)
        );
        setMovies(filteredMovies);
    }, [selectedGenre, selectedReleaseYear, search, allMovies]);

    return (
        <Container>
            <div className='text-center'>
                <h1>Movies List</h1>
            </div>
            <Row>
                <Col md={3}>
                    <Form.Select
                        value={selectedGenre}
                        aria-label='Default select example'
                        onChange={(e) => setSelectedGenre(e.target.value)}
                    >
                        <option value="">All Genre</option>
                        {selectFilterGenre.map((genre, index) => (
                            <option
                                key={index}
                                value={genre}
                            >
                                {genre}
                            </option>
                        ))}
                    </Form.Select>
                </Col>

                <Col md={3}>
                    <Form.Select
                        value={selectedReleaseYear}
                        aria-label='Default select example'
                        onChange={(e) => setSelectedReleaseYear(e.target.value)}
                    >
                        <option value="">All Year</option>
                        {selectFilterReleaseYear.map((releaseYear, index) => (
                            <option key={index} value={releaseYear}>{releaseYear}</option>
                        ))}
                    </Form.Select>
                </Col>

                <Col
                    md={6}>
                    <Form.Control
                        type="text" placeholder='Search'
                        onChange={(e) => setSearch(e.target.value)}
                        value={search}
                    />
                </Col>

            </Row>
            <Row className='text-end mt-3 mb-3'>
                <Col md={12}>
                    <Button variant="success" onClick={() => navigate('/booking/create')}>Book Ticket</Button>
                </Col>
            </Row>
            <Row>
                {movies.map((movie, index) => (
                    <Col md={3} key={index} className='mb-3'>
                        <Card style={{ width: '17rem' }}>
                            <Card.Img
                                style={{ height: '250px' }}
                                variant="top" src={`/images/${movie.poster}`} alt={movie.title}
                            />
                            <div className='p-2' style={{
                                borderBottom: '1px solid #ccc',
                            }}>
                                <Card.Text
                                    style={{
                                        fontSize: '1rem',
                                        fontWeight: 'bold',
                                        color: 'black',
                                    }}
                                    className='text-start'>{movie.title}</Card.Text>
                            </div>
                            <div className='p-2' style={{
                                borderBottom: '1px solid #ccc',
                            }}>
                                <Card.Text
                                    style={{
                                        fontSize: '1rem',
                                        fontWeight: 'bold',
                                        color: 'black',
                                    }}
                                    className='text-start'>Release Year:
                                    <span style={{
                                        fontSize: '1rem',
                                        fontWeight: 'normal',
                                        color: 'gray',
                                        marginLeft: '4px',
                                    }}>
                                        {movie.releaseYear}
                                    </span>
                                </Card.Text>
                            </div>
                            <div className='p-2' style={{
                                borderBottom: '1px solid #ccc',
                            }}>
                                <Card.Text
                                    style={{
                                        fontSize: '1rem',
                                        fontWeight: 'bold',
                                        color: 'black',
                                    }}
                                    className='text-start'>Duration:
                                    <span style={{
                                        fontSize: '1rem',
                                        fontWeight: 'normal',
                                        color: 'gray',
                                        marginLeft: '4px',
                                    }}>
                                        {movie.duration}
                                    </span>
                                </Card.Text>
                            </div>
                            <div className='p-2' style={{
                                borderBottom: '1px solid #ccc',
                            }}>
                                <Card.Text
                                    style={{
                                        fontSize: '1rem',
                                        fontWeight: 'bold',
                                        color: 'black',
                                    }}
                                    className='text-start'>Rating:
                                    <span style={{
                                        fontSize: '1rem',
                                        fontWeight: 'normal',
                                        color: 'gray',
                                        marginLeft: '4px',
                                    }}>
                                        {movie.rating}
                                    </span>
                                </Card.Text>
                            </div>
                            <div className='p-2' style={{
                                borderBottom: '1px solid #ccc',
                            }}>
                                <Card.Text
                                    style={{
                                        fontSize: '1rem',
                                        fontWeight: 'bold',
                                        color: 'black',
                                    }}
                                    className='text-start'>Booked:
                                    <span style={{
                                        fontSize: '1rem',
                                        fontWeight: 'normal',
                                        color: 'gray',
                                        marginLeft: '4px',
                                    }}>
                                        {movie.booked}
                                    </span>
                                </Card.Text>
                            </div>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    )
}

export default Movies