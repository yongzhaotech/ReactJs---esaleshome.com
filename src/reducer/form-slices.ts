import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import * as Action from '../action';

type DataRecord = Record<string, unknown>;
type LegacyAction<Fields extends object = Record<string, never>> = { type: string } & Fields;

const actionBoxSlice = createSlice({
	name: 'actionBox',
	initialState: {} as DataRecord,
	reducers: {
		setActionBox: (_state, action: PayloadAction<DataRecord>) => action.payload,
	},
});

const postErrorsSlice = createSlice({
	name: 'postErrors',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addMatcher(
				(action): action is LegacyAction<{ errors: DataRecord }> => action.type === Action.ADD_POSTERRORS,
				(_state, action) => action.errors,
			)
			.addMatcher(
				(action): action is { type: string } => action.type === Action.CLEAR_POSTERRORS,
				() => ({}),
			);
	},
});

const errorsSlice = createSlice({
	name: 'errors',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is LegacyAction<{ errors: DataRecord }> => action.type === Action.ADD_ERRORS,
			(_state, action) => action.errors,
		);
	},
});

export const { setActionBox } = actionBoxSlice.actions;
export const actionBoxReducer = actionBoxSlice.reducer;
export const setPostErrors = postErrorsSlice.reducer;
export const setErrors = errorsSlice.reducer;
