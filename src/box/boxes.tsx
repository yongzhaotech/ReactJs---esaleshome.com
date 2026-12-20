import React from 'react';
import AdvertiseContact from './advertise-contact';
import ContactUs from './contact-us';
import EmailFriendBox from './email-friend-box';
import SearchBox from './search-box';

export const Boxes: Record<string, ({ close }: { close: () => void }) => React.ReactElement> = {
	ask_poster: ({ close }) => <AdvertiseContact close={close} />,
	contact_us: ({ close }) => <ContactUs close={close} />,
	email_friend: ({ close }) => <EmailFriendBox close={close} />,
	search: ({ close }) => <SearchBox close={close} />,
};
