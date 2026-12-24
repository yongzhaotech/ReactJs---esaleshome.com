import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeBoxDialog, DialogBoxState } from '../reducer/box-dialog-slice';
import { Boxes } from './boxes';
import { trackHit } from '../common/http-client';

export const BoxDialog = () => {
	const dispatch = useDispatch();
	const dialog = useSelector((state: { boxDialog: DialogBoxState }) => state.boxDialog);
	const { box } = dialog;
	const dialogRef = React.useRef<HTMLDialogElement>(null);
	const closingFromState = React.useRef(false);
	const BoxComponent = box ? Boxes[box] : null;

	const close = React.useCallback(() => {
		dispatch(closeBoxDialog());
	}, [dispatch]);

	React.useEffect(() => {
		const dialogElement = dialogRef.current;
		if (!dialogElement) return;

		if (box && !dialogElement.open) {
			dialogElement.showModal();
		} else if (!box && dialogElement.open) {
			closingFromState.current = true;
			dialogElement.close();
		}

		if (box) {
			trackHit(`load ${box}`);
		}
	}, [box]);

	const handleClose = React.useCallback(() => {
		if (closingFromState.current) {
			closingFromState.current = false;
			return;
		}
		close();
	}, [close]);

	return (
		<dialog ref={dialogRef} onClose={handleClose} className='box'>
			{BoxComponent && <BoxComponent close={close} />}
		</dialog>
	);
};
