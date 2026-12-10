import React, { ComponentType } from 'react';
import { BrowserRouter as Router, Route, Switch, RouteComponentProps } from 'react-router-dom';
import { Config, RouteDefinition } from './route-config';
import Navigation from '../box/navigation';
import Footer from '../box/footer';
import Loading from '../box/loading';
import { route } from '../utils';
import { useAuth } from '../hook/auth-hook';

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
	const { isAuthenticated, signOut, signIn, user: { name: userName } = {} } = useAuth();

	return (
		<>
			<Navigation isAuthenticated={isAuthenticated} userName={userName} signIn={signIn} signOut={signOut} />
			<Router>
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
			</Router>
			<Footer isAuthenticated={isAuthenticated} userName={userName} />
			<Loading />
		</>
	);
};

export default RouteEngine;
