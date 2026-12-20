import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'

export type MessageDialogState = {
    open: boolean;
    message?: string;
    error: boolean;
};

const initialState: MessageDialogState = {
    open: false,
    error: false
};

const dialogSlice = createSlice({
    name: 'messageDialog',
    initialState,
    reducers: {
        openMessageDialog: (state, action: PayloadAction<{ message: string; error?: boolean }>) => {
            state.open = true;
            state.message = action.payload.message;
            state.error = action.payload.error ?? false;
        },
        closeMessageDialog: (state) => {
            state.open = false;
            state.message = undefined;
            state.error = false;
        },
    },
});

export const { openMessageDialog, closeMessageDialog } = dialogSlice.actions;
export const messageDialog = dialogSlice.reducer;
