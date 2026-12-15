import { useTransition, useEffect, useRef, useState, useCallback } from "react";
import { OIDC } from "../common/config";
import type { IDPMetadata } from "../types";

type AuthStatus = {
    isAuthenticated: boolean;
    user?: {
        name?: string;
        email?: string;
        access_level?: string;
    };
};

const base64UrlEncode = (buffer: Uint8Array): string => {
    const binary = String.fromCharCode(...buffer);
    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
};

const generateRandomBase64Url = (byteLength = 32): string => {
    const bytes = new Uint8Array(byteLength);
    crypto.getRandomValues(bytes);
    return base64UrlEncode(bytes);
};

const generateCodeChallenge = async (codeVerifier: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(codeVerifier);
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    return base64UrlEncode(new Uint8Array(hashBuffer));
};

const getAuthStatus = async (): Promise<AuthStatus | undefined> => {
    // add client_id to the request body for server-side validation
    try {
        const response = await fetch(`${OIDC.AUTHORITY}/auth/status`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            }
        });
        if (!response.ok) return undefined;
        const data = await response.json() as AuthStatus;
        return data;
    } catch {
        return undefined;
    }
};

const getOidcSettings = async (): Promise<IDPMetadata | null> => {
    try {
        const response = await fetch(`${OIDC.AUTHORITY}/.well-known/openid-configuration`, {
            cache: "no-store",
        });
        if (!response.ok) return null;
        return (await response.json()) as IDPMetadata;
    } catch {
        return null;
    }
};

const buildAuthorizationUrl = async (): Promise<string> => {
    const oidcSettings = await getOidcSettings();
    if (!oidcSettings?.authorization_endpoint) {
        throw new Error("Failed to get valid OIDC settings");
    }

    const state = generateRandomBase64Url(32);
    const nonce = generateRandomBase64Url(32);
    const codeVerifier = generateRandomBase64Url(32);
    const codeChallenge = await generateCodeChallenge(codeVerifier);

    sessionStorage.setItem("oidc_state", state);
    sessionStorage.setItem("oidc_nonce", nonce);
    sessionStorage.setItem("oidc_code_verifier", codeVerifier);

    const authorizationUrl = new URL(oidcSettings.authorization_endpoint);
    authorizationUrl.search = new URLSearchParams({
        client_id: OIDC.CLIENT_ID,
        redirect_uri: OIDC.REDIRECT_URI,
        response_type: OIDC.RESPONSE_TYPE,
        scope: OIDC.SCOPE,
        state,
        nonce,
        code_challenge: codeChallenge,
        code_challenge_method: OIDC.CODE_CHALLENGE_METHOD,
    }).toString();

    return authorizationUrl.toString();
};

const retrieveLocalStates = () => {
    const savedState = sessionStorage.getItem("oidc_state");
    const codeVerifier = sessionStorage.getItem("oidc_code_verifier");
    const nonce = sessionStorage.getItem("oidc_nonce");

    // Clean up storage & URL immediately so code/state aren't reused
    sessionStorage.removeItem("oidc_state");
    sessionStorage.removeItem("oidc_nonce");
    sessionStorage.removeItem("oidc_code_verifier");
    window.history.replaceState({}, document.title, window.location.pathname);
    return { savedState, codeVerifier, nonce };
};

export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isAuthLoading, setIsAuthLoading] = useState(true);
    const [user, setUser] = useState<AuthStatus["user"]>();
    const [isPending, startTransition] = useTransition();
    const hasProcessedCallback = useRef(false);
    const isSigningIn = useRef(false);

    useEffect(() => {
        const initAuth = async () => {
          try {
            const urlParams = new URLSearchParams(window.location.search);
            const code = urlParams.get("code");
            const returnedState = urlParams.get("state");
            const authError = urlParams.get("error");

            // 1. Handle OAuth error returned in URL
            if (authError) {
                console.error("OIDC Auth Error:", authError, urlParams.get("error_description"));
                window.history.replaceState({}, document.title, window.location.pathname);
                return;
            }

            // 2. Handle OAuth Callback (?code=...&state=...)
            if (code && returnedState) {
                // Prevent React StrictMode from exchanging the single-use code twice
                if (hasProcessedCallback.current) return;
                hasProcessedCallback.current = true;

                try {
                    const { savedState, codeVerifier, nonce } = retrieveLocalStates();

                    if (!savedState || savedState !== returnedState) {
                        throw new Error("Invalid OIDC state (possible CSRF attack)");
                    }
                    if (!codeVerifier || !nonce) {
                        throw new Error("Missing PKCE code_verifier");
                    }

                    const oidcSettings = await getOidcSettings();
                    if (!oidcSettings?.token_endpoint) {
                        throw new Error("Missing token_endpoint in OIDC metadata");
                    }

                    // 3. Exchange authorization code for tokens
                    const tokenResponse = await fetch(oidcSettings.token_endpoint, {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/x-www-form-urlencoded",
                        },
                        body: new URLSearchParams({
                            grant_type: "authorization_code",
                            client_id: OIDC.CLIENT_ID,
                            code,
                            redirect_uri: OIDC.REDIRECT_URI,
                            code_verifier: codeVerifier,
                            nonce,
                        }),
                    });

                    if (!tokenResponse.ok) {
                        const errBody = await tokenResponse.text();
                        throw new Error(`Token exchange failed: ${errBody}`);
                    }

                    // response shape:{ user: { name, email } }
                    // id_token is validated on the auth server, access and refresh tokens are stored securely on the server, an opaque session id is
                    // set to the httponly, secure, sameSite = 'lax' cookie to maintain the session
                    const tokens = await tokenResponse.json() as { user: AuthStatus['user'] };

                    setIsAuthenticated(true);
                    setUser(tokens.user);
                    return;
                } catch (err) {
                    console.error("Callback handling failed:", err);
                    setIsAuthenticated(false);
                    return;
                }
            }

            // 4. Normal page load (no ?code in URL): check existing session
            const { isAuthenticated = false, user } = await getAuthStatus() ?? {};
            setIsAuthenticated(isAuthenticated);
            setUser(user);
          } catch (err) {
            console.error("Authentication initialization failed:", err);
            setIsAuthenticated(false);
            setUser(undefined);
          } finally {
            setIsAuthLoading(false);
          }
        };

        initAuth();
    }, []);

    const signIn = useCallback(async () => {
        if (isSigningIn.current) return;
        isSigningIn.current = true;
        try {
            const authorizationUrl = await buildAuthorizationUrl();
            window.location.assign(authorizationUrl);
        } catch (err) {
            isSigningIn.current = false;
            throw err;
        }
    }, []);

    const signOut = async () => {
        try {
            const response = await fetch(`${OIDC.AUTHORITY}/auth/logout`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded"
                }
            });
            if (!response.ok) return false;
            const { success: logoutSuccess } = await response.json() as { success: boolean };
            setIsAuthenticated(!logoutSuccess);
        } catch {
            return false;
        }
    };

    const signOutWithTransition = () => {
        startTransition(async () => {
            await signOut();
        });
    };

    return { isAuthenticated, isAuthLoading, user, signIn, signOut: signOutWithTransition, isSigningOut: isPending };
};
