import React from 'react'
import type { CreateUser } from '../types/user.types';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';  // Import des icônes
import axios from "axios"
import { useDispatch } from 'react-redux';
import userActions from '../store/user-slice'
import userSlice from '../store/user-slice';

const Register = () => {
    const [userData, setUserData] = React.useState<CreateUser>({
        email: "",
        password: "",
    });
    const [error, setError] = React.useState<string>("");
    const [showPassword, setShowPassword] = React.useState<boolean>(false);

    const changeInputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const navigate = useNavigate();

    const dispatch = useDispatch()

    const loginUser = async (e: React.FormEvent<HTMLFormElement>) => {
        try {
            e.preventDefault();
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/users/login`, userData, { withCredentials: true });
            if (response.status === 200) {
                dispatch(userSlice.actions.changeCurrentUser(response.data?.userData))
                localStorage.setItem("currentUser", JSON.stringify(response?.data?.userData))
                navigate("/")
            }
            console.log("voici la réponse de connexion", response)
        } catch (error) {
            let msg = ""
            console.log("voici l'erreur de connexion", error)
            msg = axios.isAxiosError(error) ? error.response?.data.message : error instanceof Error ? error?.message : "Une erreur inconnue est survenue"
            setError(msg);
        }
    }

    return (
        <section className="register">
            <div className="container register__container">
                <h2>Connexion</h2>
                <form onSubmit={e => loginUser(e)}>
                    {/* Affichage d'une erreur */}
                    {error && <p className='form__error-message'> {error}</p>}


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


                    <p>Vous n'avez pas de compte ? <Link to='/register'>S'inscrire</Link></p>
                    <button type='submit' className='btn primary'>Connexion</button>
                </form>
            </div>
        </section>
    )
}

export default Register;