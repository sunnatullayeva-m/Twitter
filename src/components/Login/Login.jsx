import React, { useState } from 'react';
import styles from '../Home/Home.module.scss'; 
import logo from '../../assets/logo.svg';


function Login() {

    const [loginData, setLoginData] = useState({
        name: '',
        password: ''
    });

    const handleLoginChange = (e) => {
        const { name, value } = e.target;
        setLoginData({
            ...loginData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Login ma'lumotlari:", loginData);
        setLoginData({ name: '', password: '' });
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className={styles.module}>
                <img className={styles.logo} src={logo} alt="Twitter Logo" />
                
              

                <h1 className={styles.log}>Log in to Twitter</h1>
                
                <input 
                    className={styles.name}
                    name="name" 
                    type="text"
                    placeholder='Phone number, email address'
                    value={loginData.name}
                    onChange={handleLoginChange}
                />
                <input 
                    className={styles.name}
                    name="password"
                    type="password"
                    placeholder='Password'
                    value={loginData.password}
                    onChange={handleLoginChange}
                />
                
                <button className={styles.btn} type="submit">Log In</button>
            </div>
        </form>
    );
}

export default Login;