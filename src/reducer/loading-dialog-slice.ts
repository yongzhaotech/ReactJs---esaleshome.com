import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'

export type LoadingDialogState = {
    isLoading: boolean;
    hideTitle: boolean;
    loadingImagesMessage?: string;
};

const initialState: LoadingDialogState = {
    isLoading: false,
    hideTitle: false,
};

const dialogSlice = createSlice({
    name: 'loadingDialog',
    initialState,
    reducers: {
        loadingImages: (state, action: PayloadAction<string>) => {
            state.isLoading = true;
            state.hideTitle = false;
            state.loadingImagesMessage = action.payload;
        },
        loadingData: (state, action: PayloadAction<boolean | undefined>) => {
            state.isLoading = true;
            state.hideTitle = action.payload ?? false;
            state.loadingImagesMessage = undefined;
        },
        finishLoading: (state) => {
            state.isLoading = false;
            state.hideTitle = false;
            state.loadingImagesMessage = undefined;
        },
    },
});

export const { loadingImages, loadingData, finishLoading } = dialogSlice.actions;
export const loadingDialog = dialogSlice.reducer;
