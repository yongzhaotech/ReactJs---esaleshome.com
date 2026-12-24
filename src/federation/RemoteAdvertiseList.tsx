import React, { useEffect, useState, useTransition } from 'react';
import { Provider } from 'react-redux';
import { CookiesProvider, withCookies, ReactCookieProps, Cookies } from 'react-cookie';
import { PersistGate } from 'redux-persist/integration/react';
import { BrowserRouter } from 'react-router-dom';
import { store, persistor } from '../store';
import { Engine } from '../common/engine';
import { LocalizationContext } from '../context/localization-context'; // Verify exact import name/path
import { AuthenticationContext } from '../context/authentication-context';
import AdvertiseList from '../ad/advertise-list';
import { session, checkHealth } from '../utils';
import '../style/advertise.less';
import { Shareds } from '../box/shareds';
import ReactLoader from '../ad/react-loader';

const AdvertiseListShell = withCookies(({ cookies }: ReactCookieProps) => {
	const [isPending, startTransition] = useTransition();
	const [serverHealthy, setServerHealthy] = useState<boolean>();
	const isCheckingHealth = isPending || serverHealthy === undefined;

	useEffect(() => {
		return Engine.registerEvents();
	}, []);

	useEffect(() => {
		if (cookies) {
			session.cookies = cookies;
		}
	}, [cookies]);

	useEffect(() => {
		startTransition(async () => {
			let healthy: boolean | undefined = undefined;
			try {
				healthy = await checkHealth();
			} catch {
				healthy = false;
			}
			startTransition(() => {
				setServerHealthy(healthy);
			});
		});
	}, []);

	if (isCheckingHealth) {
		return <ReactLoader />;
	}

	return serverHealthy ? (
		<LocalizationContext cookies={cookies as Cookies}>
			<AuthenticationContext>
				<BrowserRouter>
					{/* Match the outer wrapper from public/index.html & advertise.tsx so grid Less selectors match */}
					<div id='esaleshome-root'>
						<main id='ad_content_area'>
							<AdvertiseList shell />
							<Shareds />
						</main>
					</div>
				</BrowserRouter>
			</AuthenticationContext>
		</LocalizationContext>
	) : (
		<section className='server-is-down'>Server is down, please try again later.</section>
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
