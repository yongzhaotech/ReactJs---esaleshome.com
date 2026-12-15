import React from "react";
import { useAuthenticationContext } from '../context/authentication-context';

const AutoSignIn = () => {
    const { signIn, isAuthenticated, isAuthLoading } = useAuthenticationContext();

    React.useEffect(() => {
        if (!isAuthLoading && !isAuthenticated) {
            void signIn().catch((error: unknown) => {
                console.error('Unable to start sign-in:', error);
            });
        }
    }, [signIn, isAuthLoading, isAuthenticated]);

	return null;
};

export default AutoSignIn;
