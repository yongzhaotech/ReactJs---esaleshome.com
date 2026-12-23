import { createSlice } from '@reduxjs/toolkit';

export type ServerState = {
    healthy: boolean;
};

const initialState: ServerState = {
    healthy: false
};

const dialogSlice = createSlice({
    name: 'serverHealth',
    initialState,
    reducers: {
        serverIsNotHealthy: (state) => {
            state.healthy = false;
        },
        serverIsHealthy: (state) => {
            state.healthy = true;
        },
    },
});

export const { serverIsNotHealthy, serverIsHealthy } = dialogSlice.actions;
export const serverHealth = dialogSlice.reducer;
