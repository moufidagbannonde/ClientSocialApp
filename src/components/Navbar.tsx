import React from 'react'
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import type { UserState } from '../types/user.types';
import type { UIState } from '../types/theme.types';
import { Search } from 'lucide-react';
import ProfileImage from './ProfileImage';
import type { AppState } from '../types/index.types';

const Navbar = () => {
  const navigate = useNavigate();

  // Récupération du userId
  const userId = useSelector((state: AppState) => state.user?.currentUser?.id);
  const token = useSelector((state: AppState) => state.user?.currentUser?.accessToken);
  const profilePhoto = useSelector((state: AppState) => state.user?.currentUser?.profilePhoto);

  return (
    <nav className="navbar">
      <div className="container navbar__container">
        <Link to="/" className="navbar__logo">FaceMatch</Link>
        <form action="" className="navbar__search"><input type="text" placeholder='Recherche' /><button type="submit"><Search /></button></form>
        <div className="navbar__right">
          <Link to={`/users/${userId}`} className="navbar__profile">
            <ProfileImage image={profilePhoto} />
          </Link>
          {
            token ? <Link to="/logout" >Se deconnecter</Link> : <Link to="/login" >Se connecter</Link>
          }
        </div>
      </div>
    </nav >
  )
}

export default Navbar