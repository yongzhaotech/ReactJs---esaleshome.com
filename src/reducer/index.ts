import { AnyAction, combineReducers } from 'redux';
import * as Action from '../action';
import { Engine } from '../common/engine';
import { advertiseDetail, advertiseList } from './advertise-slices';
import {
	dropDownMenusReducer,
	performSearchReducer,
	searchTerms,
} from './status-slices';
import { errorsReducer, postErrorsReducer } from './form-slices';
import { changeModelProperty } from './model-slice';
import { asyncLoadedImages, stateObjects, userDataSet } from './user-slices';
import { syncPostQueue } from './sync-post-slice';
import { messageDialog } from './message-dialog-slice';
import { boxDialog } from './box-dialog-slice';
import { imageDialog } from './image-dialog-slice';
import { loadingDialog } from './loading-dialog-slice';
import { serverHealth } from './server-health-slice';

type AppAction = AnyAction;

const language = (state = 'en', action: AppAction): string => {
	switch (action.type) {
		case Action.SWITCH_LANGUAGE:
			let lang = Engine.getCookie('lang') || 'en';
			lang = lang === 'en' ? 'cn' : 'en';
			Engine.setCookie('lang', lang);
			state = lang;
			return state;
		default:
			state = Engine.getCookie('lang') || 'en';
			return state;
	}
};

const RootReducer = combineReducers({
	advertiseList,
	advertiseDetail,
	searchTerms,
	MODELS: changeModelProperty,
	language,
	performSearch: performSearchReducer,
	MENUS: dropDownMenusReducer,
	POSTERRORS: postErrorsReducer,
	ERRORS: errorsReducer,
	USER: userDataSet,
	OBJECTS: stateObjects,
	IMAGES: asyncLoadedImages,
	syncPostQueue,
	messageDialog,
	boxDialog,
	imageDialog,
	loadingDialog,
	serverHealth
});

export default RootReducer;
