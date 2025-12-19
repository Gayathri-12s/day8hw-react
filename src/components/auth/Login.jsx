import axios  from "axios";
import {useState} from 'react';
import Navbar from '../Navbar';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError]  = useState('');

    function attemptLogin() {
        axios.post("https://worksheet-auth.mashupstack.com/login", {
            email: email,
            password: password,
    })
        .then((response) => {
            alert('Successfully logged in');
            console.log("Token:", response.data.token);
            setError('');
        })
        .catch(() => {
            setError('Invalid login credentials');
        });
    
    }
    return (
        <div>
            <Navbar />
            <div className="container">
                <h2>Login</h2>
                {error && <p style={{color: 'red'}}>{error}</p>}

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
                <button onClick={attemptLogin}>Login</button>
            </div>
        </div>
    );
}

export default Login;