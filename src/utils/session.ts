import { Cookies } from 'react-cookie';
import { getAuthStatus } from '../hook/auth-hook';

const langs = {
	en: 'en',
	cn: 'cn'
} as const;

const toggles = {
	en: 'cn',
	cn: 'en'
};

type Lang = keyof typeof langs;

const options = { domain: '.laoye-frontend.ca', path: '/' };

class Session {
	#_cookies: Cookies | null = null;
	#_userSignedIn: boolean = false;

	constructor() {
		(async () => {
			try {
				this.#_userSignedIn = (await getAuthStatus())?.isAuthenticated ?? false;
			} catch (error) {
				this.#_userSignedIn = false;
			}
		})();
	}

	get lang() {
		return this.#_cookies ? this.#_cookies?.get('lang') as Lang : langs.en;
	}

	toggleLang() {
		this.#_cookies?.set('lang', toggles[this.lang], options);
	}

	get userSignedIn() {
		return this.#_userSignedIn;
	}

	signOut() {
		this.#_cookies?.remove('user_is_signed_in', options);
	}

	set cookies(cookies: Cookies) {
		this.#_cookies = cookies;
	}
}

export const session = new Session();
