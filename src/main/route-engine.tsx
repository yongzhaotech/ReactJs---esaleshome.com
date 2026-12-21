import React, { ComponentType } from 'react';
import { BrowserRouter as Router, Route, Switch, RouteComponentProps } from 'react-router-dom';
import { Config, RouteDefinition } from './route-config';
import Navigation from '../box/navigation';
import Footer from '../box/footer';
import Loading from '../box/loading';
import { route } from '../utils';
import { useAuthenticationContext } from '../context/authentication-context';
import { MessageDialog } from '../box/message-dialog';
import { BoxDialog } from '../box/box-dialog';
import { ImageDialog } from '../box/image-dialog';
import { Shareds } from '../box/shareds';

const filterRoute =
	(isAuthenticated = false) =>
	({ isPublic = false }: RouteDefinition) =>
		isAuthenticated || isPublic;

const RouteComponent = (props: RouteComponentProps<any>, Comp: ComponentType) => {
	const {
		match: { params },
		history,
	} = props;

	route.params = params;
	route.history = history;

	return (
		<main id='ad_content_area'>
			<Comp {...(props as object)} />
		</main>
	);
};

const RouteEngine = () => {
	const {
		isAuthenticated,
		isAuthLoading,
		signOut,
		signIn,
		isSigningOut,
		user: { name: userName } = {},
	} = useAuthenticationContext();

	const showNavigation = window.location.pathname !== '/ads/auto-sign-in' || isAuthenticated;

	return (
		<>
			{showNavigation && <Navigation
				isAuthenticated={isAuthenticated}
				userName={userName}
				signIn={signIn}
				signOut={signOut}
				isSigningOut={isSigningOut}
			/>}
			<Router>
				{!isAuthLoading && (
					<Switch>
						{Config.filter(filterRoute(isAuthenticated)).map((route, index) => (
							<Route
								key={index}
								exact={route.exact}
								path={route.path}
								render={(props) => RouteComponent(props, route.comp)}
							/>
						))}
					</Switch>
				)}
			</Router>
			{showNavigation && <Footer
				isAuthenticated={isAuthenticated}
				userName={userName}
				signIn={signIn}
				signOut={signOut}
				isSigningOut={isSigningOut}
			/>}
			<Shareds />
		</>
	);
};

export default RouteEngine;
