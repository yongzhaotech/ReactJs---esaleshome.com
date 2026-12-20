import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeBoxDialog, DialogBoxState } from '../reducer/box-dialog-slice';
import { Boxes } from './boxes';

export const BoxDialog = () => {
	const dispatch = useDispatch();
	const dialog = useSelector((state: { boxDialog: DialogBoxState }) => state.boxDialog);
	const { box } = dialog;
	const dialogRef = React.useRef<HTMLDialogElement>(null);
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
			dialogElement.close();
		}
	}, [box]);

	return (
		<dialog ref={dialogRef} onClose={close} className='box'>
			{BoxComponent && <BoxComponent close={close} />}
		</dialog>
	);
};
