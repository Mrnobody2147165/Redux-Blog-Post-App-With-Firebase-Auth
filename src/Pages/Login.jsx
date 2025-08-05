import {useState} from 'react'
import './Login.css'
import { auth } from '../Authentication/firebase'
import { useNavigate } from 'react-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useSelector } from 'react-redux'

const Login = () => {
  const theme = useSelector((state) => state.theme.value);
  const [email , setEmail] = useState('');
  const [password , setPassword] = useState('');

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/Signup');
  }

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth , email , password);
      alert('Successfully Logged In !')
      navigate('/');

    }catch(err) {
      console.error(err);
      alert('Invalid Login !');
    }

  }

  return (
    <div className='main_container'>
    <div className={theme === 'dark' ? 'container_dark' : 'container_light'}>
        <h1>LOGIN</h1>
        <form className='login_wrapper'>
            <label className='label'>Email:</label>
            <input onChange={handleEmailChange} className='input'></input>
            <label className='label'>Password:</label>
            <input type='password' onChange={handlePasswordChange} className='input'></input>
            <div className='login-btns'>
            <button onClick={handleSubmit} className='loginbtn'>Sign In</button>
            <button onClick={handleSignup} className='loginbtn'>Sign up</button>
            </div>
        </form>
    </div>
    </div>
  )
}

export default Login