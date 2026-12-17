import React from 'react';
import AdvertiseContact from './advertise-contact';
import ContactUs from './contact-us';
import EmailFriendBox from './email-friend-box';
import SearchBox from './search-box';

export const Boxes: Record<string, () => React.ReactElement> = {
	ask_poster: () => <AdvertiseContact />,
	contact_us: () => <ContactUs />,
	email_friend: () => <EmailFriendBox />,
	search: () => <SearchBox />,
};
