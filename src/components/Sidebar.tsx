import { useDispatch } from "react-redux"
import { uiActions } from "../store/ui-slice";
import { NavLink } from "react-router-dom";
import { Mail, Palette, Bookmark, Home } from 'lucide-react';

const Sidebar = () => {
  const dispatch = useDispatch();

  const openThemeModal = () => {
    dispatch(uiActions.openThemeModal());
  }


  return (
    <menu className="sidebar">
      <NavLink to="/" className={`sidebar__item ${(isActive: string) => isActive ? "active" : ""}`}>
        <i className="sidebar__icon"><Home /></i>
        <p>Home</p>
      </NavLink>
      <NavLink to="/messages" className={`sidebar__item ${({ isActive }: string) => isActive ? "active" : ""}`}>
        <i className="sidebar__icon"><Mail /></i>
        <p>Messages</p>
      </NavLink>
      <NavLink to="/bookmarks" className={`sidebar__item ${({ isActive }: string) => isActive ? "active" : ""}`}>
        <i className="sidebar__icon"><Bookmark /></i>
        <p>Bookmarks</p>
      </NavLink>
      <a className={`sidebar__item ${({ isActive }: string) => isActive ? "active" : ""}`} onClick={() => openThemeModal()}>
        <i className="sidebar__icon"><Palette /></i>
        <p>Themes</p>
      </a>
    </menu>
  )
}

export default Sidebar;