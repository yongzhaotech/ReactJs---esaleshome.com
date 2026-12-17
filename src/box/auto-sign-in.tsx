import React from "react";
import { useHistory } from 'react-router-dom';
import { useAuthenticationContext } from '../context/authentication-context';

const AutoSignIn = () => {
    const { signIn, isAuthenticated, isAuthLoading } = useAuthenticationContext();
    const history = useHistory();

    React.useEffect(() => {
        if (!isAuthLoading && !isAuthenticated) {
            void signIn().catch((error: unknown) => {
                console.error('Unable to start sign-in:', error);
            });
        }
        if (!isAuthLoading && isAuthenticated) {
            history.replace('/ads');
        }
    }, [signIn, isAuthLoading, isAuthenticated, history]);

	return null;
};

export default AutoSignIn;
