import React, { useState } from 'react'

export default function Authform() {
    const [isLogin, setIsLogin] = useState(true);
    return (
        <div className='container'>
            <div className='form-container'>
                <div className='.form-toggle'>
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(true)}> Login</button>
                    <button className={isLogin ? 'active' : ""} onClick={() => setIsLogin(false)}> SingUp </button>
                </div>
                {isLogin ? <>
                    <div className='form'>
                        <h2>Login Form</h2>
                        <input type='email' placeholder='Email' />
                        <input type='password' placeholder='Passwaod' />
                        <a href='#'> Forget Password? </a>
                        <button>login</button>
                        <p>Not a Member?<a href='#' onClick={() => setIsLogin(false)}>SingUp now </a></p>
                    </div>
                </> : <>
                    <div className='form'>
                        <h2>SingUp Form</h2>
                        <input type='email' placeholder='Email' />
                        <input type='password' placeholder='Passwaod' />
                        <input type='password' placeholder='Conform Passwaod' />
                        <button>SingUp</button>
                    </div>
                </>}
            </div>
        </div>
    )
}
 