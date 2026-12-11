import { useCallback } from 'react';
import { clearStateModelData } from '../action';
import { clearErrors } from '../reducer/form-slices';
import { clearPostErrors, setActionBox } from '../reducer/form-slices';
import { toggleDropDownMenus } from '../reducer/status-slices';
import { useDispatch, useSelector } from 'react-redux';
import RootReducer from '../reducer';
import { route } from '../utils';
import { clearScreen as clearScreenData } from '../hook/dropdown-hook';

type Callback = (() => void) | null | undefined;

type RootState = ReturnType<typeof RootReducer>;

type BoxesState = {
	box: string | null;
};

export const addCallBack = (callBackFuncRef: Callback, cancelFuncRef: Callback): Record<string, unknown> | null => {
	let callInfo = null;

	// clearCallBack();

	if (callBackFuncRef) {
		callInfo = { callBackFuncRef, functionFlag: true };
	}
	if (cancelFuncRef) {
		callInfo = { ...(callInfo || {}), ...{ cancelFuncRef } };
	}

	return callInfo;
};

export const useFunctions = () => {
	const dispatch = useDispatch();
	const { box } = useSelector((state: RootState) => state.BOXES) as BoxesState;

	const launchMenu = useCallback(
		(boxName: string) => {
			if (boxName === 'find_visitor_ad' && route.path === '/ads/visitor-ad/edit') {
				return;
			}

			dispatch(toggleDropDownMenus());
			if (box !== boxName) {
				dispatch(setActionBox({ box: boxName }));
				dispatch(clearErrors());
			}
		},
		[dispatch, box]
	);

	const openMenu = useCallback(() => {
		dispatch(toggleDropDownMenus());
	}, [dispatch]);

	const clearScreen = useCallback(() => {
		dispatch(setActionBox({ box: null }));
		dispatch(clearErrors());
		dispatch(clearPostErrors());
		dispatch(clearStateModelData());
		clearScreenData();
	}, [dispatch]);

	return { launchMenu, clearScreen, openMenu };
};
