import twitter from '../../assets/twitter.svg'
import styles from '../Swipper/Swipper.module.scss'
import logo from '../../assets/logo.svg'
import icon1 from '../../assets/icon1.svg'
import icon2 from '../../assets/icon2.svg'
import { useState } from 'react'
import x from '../../assets/x.svg'

function Swipper() {

    const [name, setName] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        console.log('Kiritilgan ism', name);
        console.log('Kiritilgan parol', password);

        setName('');
        setPassword('');

    }


    const [namee, setNamee] = useState('')
    const [number, setNumber] = useState('')
    const [email, setEmail] = useState('')
    const [data, setData] = useState('')

    const signSubmit = (e) => {
        e.preventDefault()

        console.log('Kiritilgan ism', namee);
        console.log('Kiritilgan raqam', number);
        console.log('Kiritilgan email', email);
        console.log('Kiritilgan sana', data);

        setNamee('');
        setNumber('');
        setEmail('');
        setData('')

    }


    const [show, setShow] = useState(false)
    const [sign, setSign] = useState(false)



    return (
        <div>

            {show && (

                <form onSubmit={handleSubmit} >

                    <div className={styles.module}>

                        <img className={styles.logo} src={logo} alt="" />

                        <button onClick={() => setShow(false)} className={styles.x} >

                            <img className={styles.x} src={x} alt="" />

                        </button>

                        <h1 className={styles.log}>Log in to Twitter</h1>

                        <input className={styles.name}
                            type="text"
                            placeholder='   Phone number, email address'
                            value={name}
                            onChange={(e) => setName(e.target.value)}

                        />

                        <input className={styles.name}
                            type="Password"
                            placeholder='   Password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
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

                        <button onClick={() => setSign(false)} className={styles.x1} >

                            <img className={styles.x1} src={x} alt="" />

                        </button>

                        <h1 className={styles.log1}>Create an account</h1>

                        <input className={styles.name1}
                            type="text"
                            placeholder='   Name'
                            value={namee}
                            onChange={(e) => setNamee(e.target.value)}

                        />

                        <input className={styles.name1}
                            type="Password"
                            placeholder='   Phone number'
                            value={number}
                            onChange={(e) => setNumber(e.target.value)}
                        />

                        <input className={styles.name1}
                            type="Password"
                            placeholder='   Email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input className={styles.name1}
                            type="Password"
                            placeholder='  Date of birth'
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                        />

                        <button className={styles.btn1} type="submit" >Next</button>


                    </div>

                </form>




            )
            }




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

                    <button className={styles.btn}>
                        <p onClick={() => setSign(true)} className={styles.signn}>Sign up with phone or email </p>
                    </button>

                    <p className={styles.link}>By singing up you agree to the <span>Terms of Service</span>
                        and <span> Privacy <br /> Policy</span>, including <span>Cookie Use.</span></p>

                    <div className={styles.by}>

                        <p className={styles.alredy}>Already have an account?</p>
                        <button onClick={() => setShow(true)} className={styles.btn1}>Log in</button>

                    </div>

                </div>

            </div>

        </div >
    )
}
export default Swipper;