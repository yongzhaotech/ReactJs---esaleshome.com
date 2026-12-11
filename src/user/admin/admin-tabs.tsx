import React from 'react';
import { useLocalizationContext } from '../../context/localization-context';
import { UserFunction } from '../user-function';
import { useUserFunctions } from '../../hook/user-function-hook';
import { useAuthenticationContext } from '../../context/authentication-context';

const AdminTabs = () => {
	const { getLocalizedLabel: getLabel } = useLocalizationContext();
	const { userPage } = useUserFunctions();

	const { isAuthenticated, user: { access_level = 0 } = {} } = useAuthenticationContext();
	return isAuthenticated && Number(access_level) > 1 ? (
		<section>
			<div className='block_spacer'></div>
			<span
				className='wide_button'
				onClick={() => {
					userPage('save-category');
				}}
			>
				{getLabel('c_category')}
			</span>
			<span
				className='wide_button'
				onClick={() => {
					userPage('save-subcategory');
				}}
			>
				{getLabel('c_sub_category')}
			</span>
			<span
				className='wide_button'
				onClick={() => {
					userPage('admin-perm');
				}}
			>
				{getLabel('c_permission')}
			</span>
			<span
				className='wide_button'
				onClick={() => {
					userPage('admin-ads');
				}}
			>
				{getLabel('c_advertise')}
			</span>
			<span
				className='wide_button'
				onClick={() => {
					userPage('visitor-hits');
				}}
			>
				{getLabel('c_hit')}
			</span>
			<span
				className='wide_button'
				onClick={() => {
					userPage('admin-users');
				}}
			>
				{getLabel('c_user')}
			</span>
			<span
				className='wide_button'
				onClick={() => {
					UserFunction.genStaticContent();
				}}
			>
				{getLabel('c_static_content')}
			</span>
			<span
				className='wide_button'
				onClick={() => {
					UserFunction.genStaticHtmls();
				}}
			>
				{getLabel('c_static_html')}
			</span>
		</section>
	) : null;
};

export default AdminTabs;
