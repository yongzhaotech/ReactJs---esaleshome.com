import React from 'react';
import AdminTabs from './admin/admin-tabs';
import { useLocalizationContext } from '../context/localization-context';
import { useUserFunctions } from '../hook/user-function-hook';
import { useAuthenticationContext } from '../context/authentication-context';

const UserTabs = () => {
	const { getLocalizedLabel: getLabel } = useLocalizationContext();
	const { userPage } = useUserFunctions();

	const { isAuthenticated, signOut, signIn } = useAuthenticationContext();
	if (isAuthenticated) {
		return (
			<section>
				<span
					className='wide_button'
					onClick={signOut}
				>
					{getLabel('c_sign_out')}
				</span>
				<span
					className='wide_button'
					onClick={() => {
						userPage('user-account');
					}}
				>
					{getLabel('c_profile')}
				</span>
				<span
					className='wide_button'
					onClick={() => {
						userPage('user-advertise');
					}}
				>
					{getLabel('c_my_post')}
				</span>
				<AdminTabs />
			</section>
		);
	}

	return (
		<button className='react-link' onClick={signIn}>{getLabel('c_sign_in')}</button>
	);
};

export default UserTabs;
