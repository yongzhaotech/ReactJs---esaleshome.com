import { createSlice } from '@reduxjs/toolkit';
import * as Action from '../action';

type DataRecord = Record<string, unknown>;
type ModelAction = { type: string; search?: string; [key: string]: unknown };

const matchesSearchVariant = (type: string) =>
	(action: { type: string }): action is ModelAction =>
		action.type === type || action.type === `${type}_SEARCH`;

const modelSlice = createSlice({
	name: 'models',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addMatcher(matchesSearchVariant('SELECT_CITY'), (state, action) => {
				const search = action.search ? 'Search' : '';
				state[`cityId${search}`] = action[`cityId${search}`];
				state[`cityObj${search}`] = action[`cityObj${search}`];
			})
			.addMatcher(matchesSearchVariant('SELECT_PROVINCE'), (state, action) => {
				const search = action.search ? 'Search' : '';
				state[`provId${search}`] = action[`provId${search}`];
				state[`provObj${search}`] = action[`provObj${search}`];
				state[`cityId${search}`] = '';
			})
			.addMatcher(matchesSearchVariant('SELECT_ITEM'), (state, action) => {
				const search = action.search ? 'Search' : '';
				state[`itemId${search}`] = action[`itemId${search}`];
				state[`itemObj${search}`] = action[`itemObj${search}`];
			})
			.addMatcher(matchesSearchVariant('SELECT_CATEGORY'), (state, action) => {
				const search = action.search ? 'Search' : '';
				state[`catId${search}`] = action[`catId${search}`];
				state[`catObj${search}`] = action[`catObj${search}`];
				state[`itemId${search}`] = '';
			})
			.addMatcher(matchesSearchVariant('EXPAND_CITY'), (state, action) => {
				const search = action.search ? 'Search' : '';
				state[`expandCity${search}`] = action[`expandCity${search}`];
			})
			.addMatcher(matchesSearchVariant('EXPAND_PROVINCE'), (state, action) => {
				const search = action.search ? 'Search' : '';
				state[`expandProv${search}`] = action[`expandProv${search}`];
			})
			.addMatcher(matchesSearchVariant('EXPAND_ITEM'), (state, action) => {
				const search = action.search ? 'Search' : '';
				state[`expandItem${search}`] = action[`expandItem${search}`];
			})
			.addMatcher(matchesSearchVariant('EXPAND_CATEGORY'), (state, action) => {
				const search = action.search ? 'Search' : '';
				state[`expandCat${search}`] = action[`expandCat${search}`];
			})
			.addMatcher(
				(action): action is { type: string; adKeyword: string } =>
					action.type === Action.CHANGE_AD_KEY_WORD,
				(state, action) => {
					state.adKeyword = action.adKeyword;
				},
			)
			.addMatcher(
				(action): action is { type: string; modelData: DataRecord } =>
					action.type === Action.UPDATE_STATE_MODEL_DATA,
				(state, action) => {
					Object.assign(state, action.modelData);
				},
			)
			.addMatcher(
				(action): action is { type: string } => action.type === Action.CLEAR_STATE_MODEL_DATA,
				() => ({}),
			);
	},
});

export const changeModelProperty = modelSlice.reducer;
