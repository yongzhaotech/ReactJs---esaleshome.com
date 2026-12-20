import React, { useCallback, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import browser from '../image/gui/search-icon.svg';
import { useDebounce } from '../hook/debounce';
import { useLocalizationContext } from '../context/localization-context';
import Menus from './menus';
import LargeImages from './large-images';
import RootReducer from '../reducer';
import { keyWordSearch } from '../action';
import type { NavProps } from '../types';
import { useFunctions } from '../hook/js-function-hook';

type FooterProps = NavProps;

type RootState = ReturnType<typeof RootReducer>;

const Footer = ({ isAuthenticated, userName, signIn, signOut, isSigningOut }: FooterProps) => {
	const { launchMenu } = useFunctions();
	const box = useSelector((state: RootState) => state.boxDialog.box);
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

	const off = box === 'search' ? 'off' : '';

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
					onClick={() => launchMenu('search')}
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
			<Menus />
			<LargeImages />
		</footer>
	);
};

export default Footer;
