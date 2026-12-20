import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeMessageDialog, MessageDialogState } from '../reducer/message-dialog-slice';
import { useLocalizationContext } from '../context/localization-context';

export const MessageDialog = () => {
	const { getLocalizedLabel } = useLocalizationContext();
	const dispatch = useDispatch();
	const dialog = useSelector((state: { messageDialog: MessageDialogState }) => state.messageDialog);
	const { open, message, error } = dialog;
	const dialogRef = React.useRef<HTMLDialogElement>(null);

	const close = React.useCallback(() => {
		dispatch(closeMessageDialog());
	}, [dispatch]);

	React.useEffect(() => {
		const dialogElement = dialogRef.current;
		if (!dialogElement) return;

		if (open && !dialogElement.open) {
			dialogElement.showModal();
		} else if (!open && dialogElement.open) {
			dialogElement.close();
		}
	}, [open]);

	return (
		<dialog ref={dialogRef} onClose={close} className='message'>
			<button onClick={close}>{getLocalizedLabel('c_close')}</button>
			<p className={error ? 'error' : ''} aria-live='polite'>
				{message}
			</p>
		</dialog>
	);
};
