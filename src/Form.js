import React from 'react'
//import "./Form.css";

const Form = () => {
  return (
    <div className='main'>
        <p className='sign' align="center">Sign In</p>
        <form className='form1'>
            <input type='text' placeholder='Username' className='username'/>
            <input type='password' placeholder='Password' className='password'/>

            <a className='submit'>Sign In</a>

            <p className='forgot' align="center">
                <a href='#'>Forgot Password ?</a>
            </p>

        </form>
    
    </div>
  )
}

export default Form
