import React, { useCallback, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import browser from '../image/gui/search-icon.svg';
import { Helper } from '../common/js-funcs';
import { useDebounce } from '../hook/debounce';
import { useLocalizationContext } from '../context/localization-context';
import Menus from './menus';
import MessageBox from './message-box';
import LargeImages from './large-images';
import RootReducer from '../reducer';
import { keyWordSearch } from '../action';
import type { NavProps } from '../types';

type FooterProps = NavProps;

type RootState = ReturnType<typeof RootReducer>;

type MessageCenter = {
	MESSAGEFLAG: string;
	MESSAGE: string[];
	functionFlag?: boolean;
};

const Footer = ({ isAuthenticated, userName, signIn, signOut, isSigningOut }: FooterProps) => {
	const boxes = useSelector((state: RootState) => state.BOXES);
	const {
		MESSAGEFLAG = '',
		MESSAGE = [],
		functionFlag = false,
	} = useSelector((state: RootState) => state.messageCenter) as MessageCenter;

	const { getLocalizedLabel } = useLocalizationContext();
	const dispatch = useDispatch();
	const [word, setWord] = useState('');
	const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setWord(event.target.value);
	};
	const search = useCallback(() => {
		if (word) {
			dispatch(keyWordSearch(word));
		}
	}, [word, dispatch]);

	useDebounce(search);

	const off = boxes.box === 'search' ? 'off' : '';
	const siteMsg = MESSAGEFLAG ? 'site_msg_active' : 'site_msg';

	return (
		<footer>
			<div className='footer'>
				{isAuthenticated && userName && <span className='user-name'>{userName}</span>}
				{isAuthenticated ? (
					<button
						disabled={isSigningOut}
						type='button'
						className={`custom-button-white btn btn-default btn-sm ${isSigningOut ? 'disabled' : ''}`}
						onClick={signOut}
					>
						{isSigningOut ? 'Signing out...' : 'Single sign-out'}
					</button>
				) : (
					<button type='button' className='custom-button-white btn btn-default btn-sm' onClick={signIn}>
						Single sign-on
					</button>
				)}
				<button
					type='button'
					className='action-button'
					aria-label={getLocalizedLabel('c_search')}
					onClick={() => Helper.launchMenu('search')}
				>
					<img alt='' title={getLocalizedLabel('c_search')} className={`svg-icon ${off}`} src={browser} />
				</button>
				<input
					name='keyWordSearch'
					id='keyWordSearch'
					className='key-word-search'
					placeholder={getLocalizedLabel('c_key_search')}
					onChange={onChange}
				/>
				<label htmlFor='keyWordSearch' className='visually-hidden'>
					{getLocalizedLabel('c_key_search')}
				</label>
			</div>
			<section className={siteMsg}>
				<MessageBox messageCenter={{ MESSAGEFLAG, MESSAGE, functionFlag }} />
			</section>
			<Menus />
			<LargeImages />
		</footer>
	);
};

export default Footer;
