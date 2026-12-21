import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type DataRecord = Record<string, unknown>;

const postErrorsSlice = createSlice({
	name: 'postErrors',
	initialState: {} as DataRecord,
	reducers: {
		setPostErrors: (_state, action: PayloadAction<DataRecord>) => action.payload,
		clearPostErrors: () => ({}),
	},
});

const errorsSlice = createSlice({
	name: 'errors',
	initialState: {} as DataRecord,
	reducers: {
		setErrors: (_state, action: PayloadAction<DataRecord>) => action.payload,
		clearErrors: () => ({}),
	},
});

export const { setPostErrors, clearPostErrors } = postErrorsSlice.actions;
export const { setErrors, clearErrors } = errorsSlice.actions;
export const postErrorsReducer = postErrorsSlice.reducer;
export const errorsReducer = errorsSlice.reducer;
