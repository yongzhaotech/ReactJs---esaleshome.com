import React, { createContext, useContext, useMemo } from 'react';
import { useAuth } from '../hook/auth-hook';

type AuthenticationContextType = ReturnType<typeof useAuth>;

export const Context = createContext<AuthenticationContextType | null>(null);

export const AuthenticationContext = ({ children }: { children: React.ReactNode }) => {
	const { isAuthenticated, signOut, signIn, user } = useAuth();

	const value = useMemo(
		() => ({
			isAuthenticated,
			signOut,
			signIn,
			user,
		}),
		[isAuthenticated, signOut, signIn, user]
	);

	return <Context.Provider value={value}>{children}</Context.Provider>;
};

export const useAuthenticationContext = () => {
	const context = useContext(Context);
	if (!context) {
		throw new Error('useAuthenticationContext must be used within a AuthenticationContext');
	}
	return context;
};
