
import { createSlice } from "@reduxjs/toolkit";

const getStoredUser = () => {
    const raw = localStorage.getItem("currentUser");
    try {
        return raw ? JSON.parse(raw): null
    } catch (error) {
        return null;
    }
}
const userSlice = createSlice({
    name: "user",
    initialState: {
        // utlisateur stocké dans le localStorage
        currentUser: getStoredUser(),
        socket: null,
        onlineUsers: []
    },
    reducers: {
        // met à jour l'utilisateur actuel
        changeCurrentUser: (state, action) => {
            state.currentUser = action.payload
        },
        // stocke l'objet socket dans redux
        setSocket: (state, action) => {
            state.socket = action.payload
        },
        // met à jour la liste des utilisateurs en ligne
        setOnlineUsers: (state, action) => {
            state.onlineUsers = action.payload
        }
    }
})
// export const userActions = userSlice.actions
export const { changeCurrentUser, setSocket, setOnlineUsers } = userSlice.actions

export default userSlice;