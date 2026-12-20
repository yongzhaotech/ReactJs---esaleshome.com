import React from 'react';
import { useSelector } from 'react-redux';
import { useLocalizationContext } from '../context/localization-context';
import { useReferenceContext } from '../context/reference-context';
import { InputLabel, SubmitButtons } from './form-fields';
import { DialogBoxState } from '../reducer/box-dialog-slice';

const AdvertiseContact = ({ close }: { close: () => void }) => {
	const dialog = useSelector((state: { boxDialog: DialogBoxState }) => state.boxDialog);
	const { getLocalizedLabel } = useLocalizationContext();
	const { createActionReference } = useReferenceContext();

	const advertiseId =
			typeof dialog.data?.id === 'string' || typeof dialog.data?.id === 'number' ? dialog.data?.id : undefined,
		advertiseName =
			typeof dialog.data?.name === 'string' || typeof dialog.data?.name === 'number' ? dialog.data?.name : '';

	return (
		<div id='ask_poster_box' className='ad_action_box box-in' ref={createActionReference}>
			<div id='ask_poster'>
				<form name='ask_poster_form'>
					<div
						style={{ height: '19px', fontStyle: 'oblique', fontWeight: 'bold', color: '#1b0af9' }}
						id='advertise_name'
					>
						{advertiseName}
					</div>
					<div className='account_box_title'>{getLocalizedLabel('c_contact_poster_title')}</div>
					<div>
						<InputLabel fieldLabel='c_return_eml' fieldName='email' />
						<div className='account_box_field'>
							<input
								type='text'
								name='email'
								maxLength={100}
								placeholder='account.name@example.com'
								autoFocus
							/>
						</div>
					</div>
					<div>
						<InputLabel fieldLabel='c_msg_post_title' fieldName='message' />
						<div className='account_box_field'>
							<textarea
								name='message'
								rows={4}
								cols={100}
								placeholder={getLocalizedLabel('c_msg_post_hint')}
								onPaste={() => false}
							></textarea>
						</div>
					</div>
					<div className='account_box_label'>
						<SubmitButtons label='c_submit' name='ask_poster_form' close={close} />
						<input type='hidden' name='advertise_id' value={advertiseId} />
					</div>
				</form>
			</div>
		</div>
	);
};

export default AdvertiseContact;
