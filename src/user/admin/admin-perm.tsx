import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserData } from '../../action';
import UserTabs from '../user-tabs';
import Permission from './permission';
import { useAuthenticationContext } from '../../context/authentication-context';

interface PermissionFile {
	page: string;
	access_level: string | number;
	check_ad: string | number;
}

interface AdminPermState {
	USER: {
		profile?: { access_level?: string | number };
		files?: PermissionFile[];
	};
}

const AdminPerm = () => {
	const dispatch = useDispatch();
	const { isAuthenticated } = useAuthenticationContext();
	const { profile, files = [] } = useSelector((state: AdminPermState) => state.USER);

	useEffect(() => {
		if (isAuthenticated) {
			dispatch(fetchUserData([{ dataKey: 'profile' }, { dataKey: 'files' }]));
		}
	}, [dispatch, isAuthenticated]);

	return (
		<section>
			<UserTabs />
			<Permission profile={profile} files={files} USERSIGNEDIN={isAuthenticated} />
		</section>
	);
};

export default AdminPerm;
