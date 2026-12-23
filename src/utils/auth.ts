import { OIDC } from '../common/config';

export const checkHealth = async (): Promise<boolean> => {
	try {
		const response = await fetch(`${OIDC.AUTHORITY}/health`, { cache: 'no-store' });
		return response.ok;
	} catch {
		return false;
	}
};
