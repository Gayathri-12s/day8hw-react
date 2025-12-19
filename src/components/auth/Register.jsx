import axios from 'axios';
import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import Navbar from '../Navbar';


function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword]= useState('');
    const [error, setError]  = useState('');

    const navigate = useNavigate();

    function registerUser() {
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        const userData = {
            user_name: name,
            email: email,
            password: password ,
    };

        axios.post("https://worksheet-auth.mashupstack.com/register", userData)
            .then(() => {
                alert('Registration successful');
                navigate('/login');
            })
            .catch(() => {
                setError('Registration failed');
            });
        }

    return (
        <div>
            <Navbar />
            <div className="container">
                <h2>Register</h2>

                {error && <p style={{color: 'red'}}>{error}</p>}

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                <input
                    type="password"
                    placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button onClick={registerUser}>Register</button>


            </div>

        </div>
    );
}
export default Register