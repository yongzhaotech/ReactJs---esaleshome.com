import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Engine } from '../common/engine';
import { AdInfo } from '../common/ad-info';
import { useLocalizationContext } from '../context/localization-context';
import RootReducer from '../reducer';
import { Boxes } from './boxes';
import { route } from '../utils';
import { useFunctions } from '../hook/js-function-hook';
import { hostShell } from '../common/config';
import type { NavProps } from '../types';

type RootState = ReturnType<typeof RootReducer>;

const Navigation = ({ isAuthenticated, signIn, signOut, isSigningOut }: NavProps) => {
	const boxState = useSelector((state: RootState) => state.BOXES);
	const box = typeof boxState.box === 'string' ? boxState.box : '';
	const Box = Boxes[box];
	const menusOpen = useSelector((state: RootState) => state.MENUS);
	const { toggleLang, getLocalizedLabel } = useLocalizationContext();
	const { openMenu } = useFunctions();

	useEffect(() => {
		Engine.registerMenuItems();
	}, []);

	const goHome = () => {
		AdInfo.listAdvertise();
		route.location('');
	};

	const goHostShell = () => {
		window.location.assign(hostShell);
	};

	return (
		<nav id='ad_title_bar'>
			<nav className='btn_list'>
				{isAuthenticated ? (
					<div
						id='menu_launcher'
						className={`nav_btn ${menusOpen ? 'menu_title_active' : ''}`}
						aria-haspopup='true'
						onClick={openMenu}
					>
						{getLocalizedLabel('c_menu')}
					</div>
				) : (
					<div className='nav_btn' onClick={signIn}>
						SSO
					</div>
				)}
				<div className='nav_btn' onClick={goHome}>
					{getLocalizedLabel('c_home')}
				</div>
				<div className='nav_btn' onClick={toggleLang}>
					{getLocalizedLabel('c_language')}
				</div>
				<div className='nav_btn' onClick={goHostShell}>
					{getLocalizedLabel('c_host_shell')}
				</div>
				{isAuthenticated && (
					<div className={`nav_btn ${isSigningOut ? 'disabled' : ''}`} onClick={signOut}>
						{getLocalizedLabel(isSigningOut ? 'c_signing_out' : 'c_sign_out')}
					</div>
				)}
				{Box && (
					<div className='ad_action_box_wrapper'>
						<Box />
					</div>
				)}
			</nav>
		</nav>
	);
};

export default Navigation;
