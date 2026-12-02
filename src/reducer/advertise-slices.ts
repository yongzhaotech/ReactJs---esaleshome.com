import { createSlice } from '@reduxjs/toolkit';
import * as Action from '../action';

type DataRecord = Record<string, unknown>;
type LegacyAction<Fields extends object = Record<string, never>> = { type: string } & Fields;

const advertiseListSlice = createSlice({
	name: 'advertiseList',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(Action.FETCH_ADVERTISES, (state) => ({ ...state }))
			.addMatcher(
				(action): action is LegacyAction<{ resultSets: DataRecord }> =>
					action.type === Action.FETCH_ADVERTISES_SUCCESS,
				(state, action) => {
					state.resultSets = action.resultSets;
				},
			);
	},
});

const advertiseDetailSlice = createSlice({
	name: 'advertiseDetail',
	initialState: null as DataRecord | null,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is LegacyAction<{ advertiseDetail: DataRecord }> =>
				action.type === Action.FETCH_ADVERTISE_SUCCESS,
			(_state, action) => action.advertiseDetail,
		);
	},
});

export const advertiseList = advertiseListSlice.reducer;
export const advertiseDetail = advertiseDetailSlice.reducer;
