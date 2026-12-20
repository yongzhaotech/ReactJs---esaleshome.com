import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'

const boxes = {
    ask_poster: 'ask_poster',
    contact_us: 'contact_us',
    email_friend: 'email_friend',
    search: 'search'
} as const;

export type Box = keyof typeof boxes;

export type DialogBoxState = {
    box?: Box;
    data?: Record<string, unknown>;
};

const initialState: DialogBoxState = {};

const dialogBoxSlice = createSlice({
    name: 'boxDialog',
    initialState,
    reducers: {
        openBoxDialog: (state, action: PayloadAction<DialogBoxState>) => {
            state.box = action.payload.box;
            state.data = action.payload.data;
        },
        closeBoxDialog: (state) => {
            state.box = undefined;
            state.data = undefined;
        },
    },
});

export const { openBoxDialog, closeBoxDialog } = dialogBoxSlice.actions;
export const boxDialog = dialogBoxSlice.reducer;
