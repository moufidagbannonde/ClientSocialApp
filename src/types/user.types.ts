interface CreateUser {
    fullName?: string;
    email: string;
    password: string;
    confirmPassword?: string;
}

interface UserState {
    currentUser: CurrentUser;
    socket: null;
    onlineUsers: any[];
}

interface CurrentUser {
    id: string;
    profilePhoto: string;
    accessToken: string;
}
export type { CreateUser, UserState, CurrentUser };
