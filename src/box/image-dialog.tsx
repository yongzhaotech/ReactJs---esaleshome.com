import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { closeImageDialog } from '../reducer/image-dialog-slice';
import LargeImages from './large-images';
import type { ImageItem } from './large-images';
import { DialogImageState } from '../reducer/image-dialog-slice';

export const ImageDialog = () => {
	const dispatch = useDispatch();
	const imageDialog = useSelector((state: { imageDialog: DialogImageState }) => state.imageDialog);
	const { open, currentImage = 0, listImages: images = [] } = imageDialog;
	const listImages = images as ImageItem[];
	const dialogRef = React.useRef<HTMLDialogElement>(null);

	const close = React.useCallback(() => {
		dispatch(closeImageDialog());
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
		<dialog ref={dialogRef} onClose={close} className='image'>
			{open && <LargeImages listImages={listImages} currentImage={currentImage} />}
		</dialog>
	);
};
