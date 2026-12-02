import { createSlice } from '@reduxjs/toolkit';
import * as Action from '../action';

type DataRecord = Record<string, unknown>;
type LegacyAction<Fields extends object = Record<string, never>> = { type: string } & Fields;

const actionBoxSlice = createSlice({
	name: 'actionBox',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is LegacyAction<{ box: DataRecord }> => action.type === Action.SET_ACTION_BOX,
			(_state, action) => action.box,
		);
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

export const setActionBox = actionBoxSlice.reducer;
export const setPostErrors = postErrorsSlice.reducer;
export const setErrors = errorsSlice.reducer;
