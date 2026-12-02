import { createSlice } from '@reduxjs/toolkit';
import * as Action from '../action';

type DataRecord = Record<string, unknown>;
type LegacyAction<Fields extends object = Record<string, never>> = { type: string } & Fields;

const userDataSlice = createSlice({
	name: 'userData',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is LegacyAction<{ dataSets: DataRecord[] }> =>
				action.type === Action.FETCH_USER_DATA_SUCCESS,
			(state, action) => {
				action.dataSets.forEach((dataSet) => Object.assign(state, dataSet));
			},
		);
	},
});

const stateObjectsSlice = createSlice({
	name: 'stateObjects',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is LegacyAction<{ objects: DataRecord }> =>
				action.type === Action.SAVE_STATE_OBJECTS,
			(state, action) => {
				Object.assign(state, action.objects);
			},
		);
	},
});

const asyncLoadedImagesSlice = createSlice({
	name: 'asyncLoadedImages',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is LegacyAction<{ images: Array<string | number> }> =>
				action.type === Action.ASYNC_IMAGE_LOADED,
			(state, action) => {
				action.images.forEach((image) => {
					state[image] = true;
				});
			},
		);
	},
});

export const userDataSet = userDataSlice.reducer;
export const stateObjects = stateObjectsSlice.reducer;
export const asyncLoadedImages = asyncLoadedImagesSlice.reducer;
