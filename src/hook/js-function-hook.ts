import { useCallback } from 'react';
import { clearStateModelData } from '../action';
import { clearErrors } from '../reducer/form-slices';
import { clearPostErrors } from '../reducer/form-slices';
import { toggleDropDownMenus } from '../reducer/status-slices';
import { useDispatch } from 'react-redux';
import { openBoxDialog, Box } from '../reducer/box-dialog-slice';
import { clearScreen as clearScreenData } from '../hook/dropdown-hook';

export const useFunctions = () => {
	const dispatch = useDispatch();

	const launchMenu = useCallback(
		(boxName: string, data?: Record<string, unknown>) => {
			dispatch(toggleDropDownMenus());
			dispatch(openBoxDialog({ box: boxName as Box, data }));
			dispatch(clearErrors());
		},
		[dispatch]
	);

	const openMenu = useCallback(() => {
		dispatch(toggleDropDownMenus());
	}, [dispatch]);

	const clearScreen = useCallback(() => {
		dispatch(clearErrors());
		dispatch(clearPostErrors());
		dispatch(clearStateModelData());
		clearScreenData();
	}, [dispatch]);

	return { launchMenu, clearScreen, openMenu };
};
