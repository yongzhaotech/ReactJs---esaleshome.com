import React from 'react';
import { useSelector } from 'react-redux';
import { InputLabel, SubmitButtons } from './form-fields';
import { useLocalizationContext } from '../context/localization-context';
import { DialogBoxState } from '../reducer/box-dialog-slice';

const EmailFriendBox = ({ close }: { close: () => void }) => {
	const dialog = useSelector((state: { boxDialog: DialogBoxState }) => state.boxDialog);
	const { getLocalizedLabel } = useLocalizationContext();

	const advertiseId =
		typeof dialog.data?.id === 'string' || typeof dialog.data?.id === 'number' ? dialog.data?.id : undefined;

	return (
		<div id='email_friend_box' className='ad_action_box box-in'>
			<form name='email_friend_form'>
				<div>
					<div className='account_box_title'>{getLocalizedLabel('c_email_friend_link')}</div>
					<InputLabel fieldLabel='c_return_eml' fieldName='email' />
					<div className='account_box_field'>
						<input type='text' name='email' autoFocus />
					</div>
				</div>
				<div>
					<InputLabel fieldLabel='c_friend_eml' fieldName='friend_email' />
					<div className='account_box_field'>
						<input type='text' name='friend_email' />
					</div>
				</div>
				<div className='account_box_label'>
					<SubmitButtons label='c_submit' name='email_friend_form' close={close} />
					<input type='hidden' name='advertise_id' value={advertiseId} />
				</div>
			</form>
		</div>
	);
};

export default EmailFriendBox;
