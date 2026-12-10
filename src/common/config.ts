export const host = 'https://auth.app.test';
export const largeImageSrc = `${host}/image/ad/large/`;
export const smallImageSrc = `${host}/image/ad/small/`;
export const optionHeight = '33.5px';
export const connection = {
	'-1': '',
	'0': 'Your network might have denied access to localhost:88'
};
export const title = 'esaleshome.com';
export const reactAppBase = 'https://react.app.test';
export const hostShell = 'https://host.app.test';

export const OIDC: Record<string, string> = {
	AUTHORITY: "https://auth.app.test",
	SCOPE: "openid profile email api.read access_level",
	CLIENT_ID: "react-app",
	REDIRECT_URI: "https://react.app.test/ads/",
	RESPONSE_TYPE: "code",
	GRANT_TYPE: "authorization_code",
	CODE_CHALLENGE_METHOD: "S256",
};