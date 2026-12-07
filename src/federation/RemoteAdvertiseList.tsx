import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { CookiesProvider, withCookies, ReactCookieProps, Cookies } from 'react-cookie';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import { store, persistor } from '../store';
import { Engine } from '../common/engine';
import { LocalizationContext } from '../context/localization-context'; // Verify exact import name/path
import { ReferenceContext } from '../context/reference-context'; // Verify exact import name/path
import AdvertiseList from '../ad/advertise-list';
import { session } from '../utils';
// import base styles so AdvertiseList looks styled in the host
import '../style/advertise.less';

const AdvertiseListShell = withCookies(({ cookies }: ReactCookieProps) => {
	useEffect(() => {
		return Engine.registerEvents();
	}, []);

	useEffect(() => {
		if (cookies) {
			session.cookies = cookies;
		}
	}, [cookies]);

	return (
		<LocalizationContext cookies={cookies as Cookies}>
			<ReferenceContext>
				<BrowserRouter>
					{/* Match the outer wrapper from public/index.html & advertise.tsx so grid Less selectors match */}
					<div id='esaleshome-root'>
						<main id='ad_content_area'>
							<AdvertiseList shell />
						</main>
					</div>
				</BrowserRouter>
			</ReferenceContext>
		</LocalizationContext>
	);
});

const RemoteAdvertiseList = () => {
	return (
		<Provider store={store}>
			<CookiesProvider>
				<PersistGate loading={null} persistor={persistor}>
					<AdvertiseListShell />
				</PersistGate>
			</CookiesProvider>
		</Provider>
	);
};

export default RemoteAdvertiseList;
