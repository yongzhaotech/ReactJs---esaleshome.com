import { createSlice } from '@reduxjs/toolkit';
import * as Action from '../action';

type LegacyAction<Fields extends object = Record<string, never>> = { type: string } & Fields;

const searchTermsSlice = createSlice({
	name: 'searchTerms',
	initialState: [] as unknown[],
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addMatcher(
				(action): action is LegacyAction<{ terms: unknown[] }> =>
					action.type === Action.ADD_SEARCHTERMS,
				(_state, action) => action.terms,
			)
			.addMatcher(
				(action): action is { type: string } => action.type === Action.CLEAR_SEARCHTERMS,
				() => [],
			);
	},
});

const performSearchSlice = createSlice({
	name: 'performSearch',
	initialState: false,
	reducers: {
		performSearch: () => true,
	},
});

const dropDownMenusSlice = createSlice({
	name: 'dropDownMenus',
	initialState: false,
	reducers: {
		toggleDropDownMenus: (state) => !state,
	},
});

export const searchTerms = searchTermsSlice.reducer;
export const { performSearch } = performSearchSlice.actions;
export const performSearchReducer = performSearchSlice.reducer;
export const { toggleDropDownMenus } = dropDownMenusSlice.actions;
export const dropDownMenusReducer = dropDownMenusSlice.reducer;
