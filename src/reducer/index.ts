import { AnyAction, combineReducers } from 'redux';
import * as Action from '../action';
import { Engine } from '../common/engine';
import { advertiseDetail, advertiseList } from './advertise-slices';
import {
	dropDownMenusReducer,
	loadingData,
	loadingImagesMessage,
	messageCenter,
	performSearchReducer,
	searchTerms,
} from './status-slices';
import { actionBoxReducer, errorsReducer, postErrorsReducer } from './form-slices';
import { changeModelProperty } from './model-slice';
import { asyncLoadedImages, stateObjects, userDataSet } from './user-slices';
import { syncPostQueue } from './sync-post-slice';
import { messageDialog } from './message-dialog-slice';
import { boxDialog } from './box-dialog-slice';
import { imageDialog } from './image-dialog-slice';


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
	messageCenter,
	searchTerms,
	loadingData,
	MODELS: changeModelProperty,
	language,
	performSearch: performSearchReducer,
	MENUS: dropDownMenusReducer,
	BOXES: actionBoxReducer,
	POSTERRORS: postErrorsReducer,
	ERRORS: errorsReducer,
	USER: userDataSet,
	OBJECTS: stateObjects,
	IMAGES: asyncLoadedImages,
	loadingImagesMessage,
	syncPostQueue,
	messageDialog,
	boxDialog,
	imageDialog
});

export default RootReducer;
