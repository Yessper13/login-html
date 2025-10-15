import React, { useState } from 'react';

const LoginRegister = () => {
    const [isLogin, setIsLogin] = useState(true);

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    const [registerData, setRegisterData] = useState({
        fullName: '',
        email: '',
        username: '',
        password: ''
    });

    const handleLoginClick = () => {
        setIsLogin(true);
    };

    const handleRegisterClick = () => {
        setIsLogin(false);
    };

    const handleLoginChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleRegisterChange = (e) => {
        const { name, value } = e.target;
        setRegisterData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        console.log('Login data submitted:', loginData);
        // Aquí se podría añadir la lógica para enviar los datos a un servidor
    };

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        console.log('Register data submitted:', registerData);
        // Aquí se podría añadir la lógica para enviar los datos a un servidor
    };

    return (
        <main>
            <div className={`contenedor__todo ${isLogin ? 'login' : 'register'}`}>
                <div className="caja__trasera">
                    <div className="caja__trasera-login">
                        <h3>¿Ya tienes una cuenta?</h3>
                        <p>Inicia sesión para entrar en la página</p>
                        <button id="btn__iniciar-sesion" onClick={handleLoginClick}>Iniciar Sesión</button>
                    </div>
                    <div className="caja__trasera-register">
                        <h3>¿Aún no tienes una cuenta?</h3>
                        <p>Regístrate para que puedas iniciar sesión</p>
                        <button id="btn__registrarse" onClick={handleRegisterClick}>Regístrarse</button>
                    </div>
                </div>

                <div className="contenedor__login-register">
                    {isLogin ? (
                        <form onSubmit={handleLoginSubmit} className="formulario__login">
                            <h2>Iniciar Sesión</h2>
                            <input type="email" name="email" placeholder="Correo Electronico" value={loginData.email} onChange={handleLoginChange} required />
                            <input type="password" name="password" placeholder="Contraseña" value={loginData.password} onChange={handleLoginChange} required />
                            <button type="submit">Entrar</button>
                        </form>
                    ) : (
                        <form onSubmit={handleRegisterSubmit} className="formulario__register">
                            <h2>Regístrarse</h2>
                            <input type="text" name="fullName" placeholder="Nombre completo" value={registerData.fullName} onChange={handleRegisterChange} required />
                            <input type="email" name="email" placeholder="Correo Electronico" value={registerData.email} onChange={handleRegisterChange} required />
                            <input type="text" name="username" placeholder="Usuario" value={registerData.username} onChange={handleRegisterChange} required />
                            <input type="password" name="password" placeholder="Contraseña" value={registerData.password} onChange={handleRegisterChange} required />
                            <button type="submit">Regístrarse</button>
                        </form>
                    )}
                </div>
            </div>
        </main>
    );
};

export default LoginRegister;