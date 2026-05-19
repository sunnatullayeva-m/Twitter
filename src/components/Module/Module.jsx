import React, { useState } from 'react';
import logo from '../../assets/logo.svg';
import styles from '../Home/Home.module.scss'

function Module() {


    const [signData, setSignData] = useState({
        namee: '',
        number: '',
        email: '',
        data: ''
    });

    const [sign, setSign] = useState(true);

    const handleSignChange = (e) => {
        const { name, value } = e.target;
        setSignData({
            ...signData,
            [name]: value
        });
    };

    const signSubmit = (e) => {
        e.preventDefault();
        console.log("Sign Up ma'lumotlari (Object):", signData);
        
        setSignData({ namee: '', number: '', email: '', data: '' });
    };

    if (!sign) return null;

    return (
        <form onSubmit={signSubmit}>
            <div className={styles.module1}>
                <img className={styles.logo1} src={logo} alt="Logo" />
               
                <h1 className={styles.log1}>Create an account</h1>
                
                <input 
                    className={styles.name1}
                    name="namee"
                    type="text"
                    placeholder='   Name'
                    value={signData.namee}
                    onChange={handleSignChange}
                />
                <input 
                    className={styles.name1}
                    name="number"
                    type="text"
                    placeholder='   Phone number'
                    value={signData.number}
                    onChange={handleSignChange}
                />
                <input 
                    className={styles.name1}
                    name="email"
                    type="email"
                    placeholder='   Email'
                    value={signData.email}
                    onChange={handleSignChange}
                />
                <input 
                    className={styles.name1}
                    name="data"
                    type="text"
                    placeholder='   Date of birth'
                    value={signData.data}
                    onChange={handleSignChange}
                />
                
                <button className={styles.btn1} type="submit">Next</button>
            </div>
        </form>
    );
}

export default Module;