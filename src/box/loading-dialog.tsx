import React from 'react';
import { useSelector } from 'react-redux';
import logo from '../logo.svg';
import { LoadingDialogState } from '../reducer/loading-dialog-slice';
import { useLocalizationContext } from '../context/localization-context';

export const LoadingDialog = () => {
	const { getLocalizedLabel } = useLocalizationContext();
	const dialog = useSelector((state: { loadingDialog: LoadingDialogState }) => state.loadingDialog);
	const { isLoading, loadingImagesMessage, hideTitle } = dialog;
	const dialogRef = React.useRef<HTMLDialogElement>(null);

	React.useEffect(() => {
		const dialogElement = dialogRef.current;
		if (!dialogElement) return;

		if (isLoading && !dialogElement.open) {
			dialogElement.showModal();
		} else if (!isLoading && dialogElement.open) {
			dialogElement.close();
		}
	}, [isLoading]);

	return (
		<dialog ref={dialogRef} closedby='none' className='loading'>
			{isLoading && (
				<div className={hideTitle ? 'transparent' : 'load_message'}>
					<div>
						{!hideTitle && (
							<>
								<h4>{getLocalizedLabel('loading_data')}</h4>
								<div className='devider'></div>
							</>
						)}
					</div>
					{loadingImagesMessage && `${getLocalizedLabel('loading_large_image')}: ${loadingImagesMessage}`}
					<img className='rotate-on' alt='' src={logo} height='65' />
				</div>
			)}
		</dialog>
	);
};
