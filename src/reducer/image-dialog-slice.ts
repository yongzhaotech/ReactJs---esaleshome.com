import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit'

type imageNumber = string | number;

type ImageItem = {
    i: imageNumber;
} | imageNumber;

export type DialogImageState = {
    currentImage?: imageNumber;
    listImages?: ImageItem[];
    open?: boolean;
};

const initialState: DialogImageState = {
    open: false
};

const dialogImageSlice = createSlice({
    name: 'imageDialog',
    initialState,
    reducers: {
        openImageDialog: (state, action: PayloadAction<DialogImageState>) => {
            state.currentImage = action.payload.currentImage;
            state.listImages = action.payload.listImages;
            state.open = true;
        },
        viewImage: (state, action: PayloadAction<imageNumber>) => {
            state.currentImage = action.payload;
        },
        closeImageDialog: (state) => {
            state.currentImage = undefined;
            state.listImages = undefined;
            state.open = false;
        },
    },
});

export const { openImageDialog, closeImageDialog, viewImage } = dialogImageSlice.actions;
export const imageDialog = dialogImageSlice.reducer;
