import { createSlice } from '@reduxjs/toolkit';
import * as Action from '../action';

type DataRecord = Record<string, unknown>;
type LegacyAction<Fields extends object = Record<string, never>> = { type: string } & Fields;

const messageCenterSlice = createSlice({
	name: 'messageCenter',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addMatcher(
				(action): action is LegacyAction<{
					error?: boolean;
					message?: unknown;
					callbacks?: DataRecord | null;
				}> => action.type === Action.ADD_MESSAGE,
				(state, action) => {
					state.MESSAGEFLAG = action.error ? 'error' : 'success';
					state.MESSAGE = Array.isArray(action.message) ? action.message : [action.message];
					if (action.callbacks) Object.assign(state, action.callbacks);
				},
			)
			.addMatcher(
				(action): action is { type: string } => action.type === Action.CLEAR_MESSAGE,
				(state) => {
					state.MESSAGEFLAG = '';
					state.MESSAGE = [];
					state.functionFlag = false;
				},
			);
	},
});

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

const loadingDataSlice = createSlice({
	name: 'loadingData',
	initialState: {} as DataRecord,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is LegacyAction<{ flag?: boolean; hideTitle?: boolean }> =>
				action.type === Action.LOADING_DATA,
			(state, action) => {
				state.ISLOADINGDATA = action.flag || null;
				state.HIDELOADINGTITLE = action.hideTitle || null;
			},
		);
	},
});

const performSearchSlice = createSlice({
	name: 'performSearch',
	initialState: false,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is { type: string } => action.type === Action.PERFORM_SEARCH,
			() => true,
		);
	},
});

const dropDownMenusSlice = createSlice({
	name: 'dropDownMenus',
	initialState: false,
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is { type: string } => action.type === Action.SET_DROP_DWON_MENUS,
			(state) => !state,
		);
	},
});

const loadingImagesMessageSlice = createSlice({
	name: 'loadingImagesMessage',
	initialState: '',
	reducers: {},
	extraReducers: (builder) => {
		builder.addMatcher(
			(action): action is LegacyAction<{ message: string }> =>
				action.type === Action.LOADING_LARGE_IMAGE_COUNT,
			(_state, action) => action.message,
		);
	},
});

export const messageCenter = messageCenterSlice.reducer;
export const searchTerms = searchTermsSlice.reducer;
export const loadingData = loadingDataSlice.reducer;
export const performSearch = performSearchSlice.reducer;
export const dropDownMenus = dropDownMenusSlice.reducer;
export const loadingImagesMessage = loadingImagesMessageSlice.reducer;
