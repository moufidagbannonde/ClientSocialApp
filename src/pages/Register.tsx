import React from 'react'
import type { CreateUser } from '../types/user.types';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';  // Import des icônes
import axios from "axios"

const Register = () => {
    const [userData, setUserData] = React.useState<CreateUser>({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: ""
    });
    const [error, setError] = React.useState<string>("");
    const [showPassword, setShowPassword] = React.useState<boolean>(false);
    const [showConfirmPassword, setShowConfirmPassword] = React.useState<boolean>(false);

    const changeInputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const navigate = useNavigate();

    const registerUser = async (e: React.FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/users/register`, userData);
            if(response.status === 201) navigate("/login")
            console.log("voici la réponse retournée", response)
        } catch (error) {
            let msg = ""
            console.log("voici l'erreur", error)
            msg = axios.isAxiosError(error) ? error.response?.data.message : error instanceof Error ? error?.message : "Une erreur inconnue est survenue"
            setError(msg);
        }
    }

    return (
        <section className="register">
            <div className="container register__container">
                <h2>Inscription</h2>
                <form onSubmit={e => registerUser(e)}>
                    {/* Affichage d'une erreur */}
                    {error && <p className='form__error-message'> {error}</p>}

                    {/* Nom complet */}
                    <input
                        type="text"
                        name="fullName"
                        placeholder='Nom complet'
                        value={userData.fullName}
                        onChange={changeInputHandler}
                        autoFocus
                    />

                    {/* Email */}
                    <input
                        type="email"
                        name="email"
                        placeholder='Email'
                        value={userData.email}
                        onChange={changeInputHandler}
                    />

                    {/* Mot de passe */}
                    <div className="password__controller">
                        <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder='Mot de passe'
                            value={userData.password}
                            onChange={changeInputHandler}
                        />
                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            style={{ cursor: 'pointer' }}
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </span>
                    </div>

                    {/* Confirmation de mot de passe */}
                    <div className="password__controller">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder='Confirmer le mot de passe'
                            value={userData.confirmPassword}
                            onChange={changeInputHandler}
                        />
                        <span
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            style={{ cursor: 'pointer' }}
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </span>
                    </div>

                    <p>Vous avez déjà un compte ? <Link to='/login'>Connexion</Link></p>
                    <button type='submit' className='btn primary'>Inscription</button>
                </form>
            </div>
        </section>
    )
}

export default Register