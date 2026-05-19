import twitter from '../../assets/twitter.svg'
import styles from '../Home/Home.module.scss'
import logo from '../../assets/logo.svg'
import icon1 from '../../assets/icon1.svg'
import icon2 from '../../assets/icon2.svg'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom';
// import x from '../../assets/x.svg'

function Home() {
    // // Log In formasi uchun obyekt (nomlar o'zgartirilmadi)
    // const [loginData, setLoginData] = useState({
    //     name: '',
    //     password: ''
    // })

    // // Sign Up formasi uchun obyekt (nomlar o'zgartirilmadi)
    // const [signData, setSignData] = useState({
    //     namee: '',
    //     number: '',
    //     email: '',
    //     data: ''
    // })

    // const [show, setShow] = useState(false)
    // const [sign, setSign] = useState(false)

    // // Log In inputlari uchun
    // const handleLoginChange = (e) => {
    //     setLoginData({
    //         ...loginData,
    //         [e.target.name]: e.target.value
    //     })
    // }

    // // Sign Up inputlari uchun
    // const handleSignChange = (e) => {
    //     setSignData({
    //         ...signData,
    //         [e.target.name]: e.target.value
    //     })
    // }



    // const signSubmit = (e) => {
    //     e.preventDefault()
    //     // Konsolda yaxlit obyekt ko'rinishida chiqadi
    //     console.log('Sign Up Object:', signData); 

    //     setSignData({ namee: '', number: '', email: '', data: '' });
    // }

    return (
        <div>
            {/* {show && (
                <form onSubmit={handleSubmit} >
                    <div className={styles.module}>
                        <img className={styles.logo} src={logo} alt="" />
                        <button type="button" onClick={() => setShow(false)} className={styles.x} >
                            <img className={styles.x} src={x} alt="" />
                        </button>
                        <h1 className={styles.log}>Log in to Twitter</h1>
                        <input className={styles.name}
                            name="name" // Obyektdagi kalit bilan bir xil
                            type="text"
                            placeholder='   Phone number, email address'
                            value={loginData.name}
                            onChange={handleLoginChange}
                        />
                        <input className={styles.name}
                            name="password"
                            type="Password"
                            placeholder='   Password'
                            value={loginData.password}
                            onChange={handleLoginChange}
                        />
                        <button className={styles.btn} type="submit" >Log In</button>
                        <p className={styles.sign}>Sign up to Twitter</p>
                    </div>
                </form>
            )}

            {sign && (
                <form onSubmit={signSubmit} >
                    <div className={styles.module1}>
                        <img className={styles.logo1} src={logo} alt="" />
                        <button type="button" onClick={() => setSign(false)} className={styles.x1} >
                            <img className={styles.x1} src={x} alt="" />
                        </button>
                        <h1 className={styles.log1}>Create an account</h1>
                        <input className={styles.name1}
                            name="namee"
                            type="text"
                            placeholder='   Name'
                            value={signData.namee}
                            onChange={handleSignChange}
                        />
                        <input className={styles.name1}
                            name="number"
                            type="text"
                            placeholder='   Phone number'
                            value={signData.number}
                            onChange={handleSignChange}
                        />
                        <input className={styles.name1}
                            name="email"
                            type="email"
                            placeholder='   Email'
                            value={signData.email}
                            onChange={handleSignChange}
                        />
                        <input className={styles.name1}
                            name="data"
                            type="text"
                            placeholder='   Date of birth'
                            value={signData.data}
                            onChange={handleSignChange}
                        />
                        <button className={styles.btn1} type="submit" >Next</button>
                    </div>
                </form>
            )} */}

            <div className={styles.perent}>
                <div className={styles.ong}>
                    <img src={twitter} alt="" />
                </div>
                <div className={styles.chap}>
                    <img className={styles.logo} src={logo} alt="" />
                    <h1 className={styles.happen}>Happening now</h1>
                    <h3 className={styles.join}>Join Twitter today</h3>
                    <button className={styles.btn}>
                        <img className={styles.google} src={icon1} alt="" />
                        <p className={styles.sign}>Sign up with Google</p>
                    </button>
                    <button className={styles.btn}>
                        <img className={styles.google} src={icon2} alt="" />
                        <p className={styles.sign}>Sign up with Apple</p>
                    </button>
                    <Link to='/module' className={styles.btn} >
                        <p className={styles.signn}>Sign up with phone or email </p>
                    </Link>

                    <button className={styles.btn}>

                        <Link to='/profilepage' className={styles.page} >
                            <p>Profile</p>
                        </Link>

                    </button>

                    <Link to="/contact" >

                        <p>Comment</p>

                    </Link>

                    <p className={styles.link}>By singing up you agree to the <span>Terms of Service</span> and <span> Privacy Policy</span>, including <span>Cookie Use.</span></p>
                    <div className={styles.by}>
                        <p className={styles.alredy}>Already have an account?</p>
                        <Link to='/login' className={styles.btn1}>
                            Log in
                        </Link>
                    </div>
                </div>
            </div>

            <Outlet />

        </div>
    )
}

export default Home;