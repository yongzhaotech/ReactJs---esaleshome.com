import React, { createContext, useContext, useMemo } from 'react';
import { useAuth } from '../hook/auth-hook';

type AuthenticationContextType = ReturnType<typeof useAuth>;

export const Context = createContext<AuthenticationContextType | null>(null);

export const AuthenticationContext = ({ children }: { children: React.ReactNode }) => {
	const { isAuthenticated, isAuthLoading, signOut, signIn, user, isSigningOut } = useAuth();

	const value = useMemo(
		() => ({
			isAuthenticated,
			isAuthLoading,
			isSigningOut,
			signOut,
			signIn,
			user,
		}),
		[isAuthenticated, isAuthLoading, isSigningOut, signOut, signIn, user]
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
