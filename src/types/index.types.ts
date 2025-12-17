import type { UIState } from "./theme.types"
import type { UserState } from "./user.types"

interface AppState {
    ui: UIState,
    user: UserState
}

export type { AppState }