import React, { useEffect, useState, useTransition } from 'react';
import { Cookies, withCookies } from 'react-cookie';
import '../style/advertise.less';
import { Engine } from '../common/engine';
import RouteEngine from './route-engine';
import { LocalizationContext } from '../context/localization-context';
import { AuthenticationContext } from '../context/authentication-context';
import { session, checkHealth } from '../utils';
import ReactLoader from '../ad/react-loader';

interface AdvertiseProps {
	cookies: Cookies;
}

const Advertise = ({ cookies }: AdvertiseProps) => {
	const [isPending, startTransition] = useTransition();
	const [serverHealthy, setServerHealthy] = useState<boolean>();
	const isCheckingHealth = isPending || serverHealthy === undefined;

	useEffect(() => {
		if (cookies) {
			session.cookies = cookies;
		}
	}, [cookies]);

	useEffect(() => {
		return Engine.registerEvents();
	}, []);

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
		<LocalizationContext cookies={cookies}>
			<AuthenticationContext>
				<RouteEngine />
			</AuthenticationContext>
		</LocalizationContext>
	) : (
		<section className='server-is-down'>Server is down, please try again later.</section>
	);
};

export default withCookies(Advertise);
