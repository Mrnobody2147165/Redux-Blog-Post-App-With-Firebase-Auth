import {useState} from 'react'
import './Signup.css'
import { useNavigate } from 'react-router'
import { auth } from '../Authentication/firebase'
import {createUserWithEmailAndPassword } from "firebase/auth";
import { useSelector } from 'react-redux';

const Signup = () => {
    const theme = useSelector((state) => state.theme.value);
    const [email , setEmail] = useState('');
    const [password , setPassword] = useState('');

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/Login');
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
            await createUserWithEmailAndPassword(auth , email , password);
            alert('New User created Successfully !');
            navigate('/Login');
        }catch(err) {
            alert(err);
        }
    }

    const handleEmailChange = (e) => {
       setEmail(e.target.value);
    }

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    }

  return (
    <div className='main_container'>
    <div className={theme === 'dark' ? 'container_dark' : 'container_light'}>
        <h1>Sign Up</h1>
        <form className='login_wrapper'>
            <label className='label'>Email:</label>
            <input onChange={handleEmailChange} className='input'></input>
            <label className='label'>Password:</label>
            <input type='password' onChange={handlePasswordChange} className='input'></input>
            <div className='login-btns'>
            <button className='loginbtn' onClick={handleLogin}>Sign In</button>
            <button className='loginbtn' onClick={handleSubmit}>Sign up</button>
            </div>
        </form>
    </div>
    </div>
  )
}

export default Signup