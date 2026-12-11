import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import UserTabs from './user-tabs';
import UserProfile from './user-profile';
import { fetchUserData } from '../action';
import RootReducer from '../reducer';
import { useAuthenticationContext } from '../context/authentication-context';

type RootState = ReturnType<typeof RootReducer>;

interface UserProfileState {
	profile?: {
		first_name?: string;
		last_name?: string;
		email?: string;
	};
}

const UserAccount = () => {
	const { profile } = useSelector((state: RootState) => state.USER) as UserProfileState;
	const dispatch = useDispatch();
	const { isAuthenticated } = useAuthenticationContext();

	useEffect(() => {
		if (isAuthenticated && !profile) {
			dispatch(fetchUserData([{ dataKey: 'profile' }]));
		}
	}, [dispatch, profile, isAuthenticated]);

	return (
		<>
			<UserTabs />
			<UserProfile />
		</>
	);
};

export default UserAccount;
