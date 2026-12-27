import { forgetHandedOver, handedOver, handOver } from '@/lib/handover';
import { supabase } from '@/lib/supabase';

// The real client, on purpose: what must be heard is its own announcement of a
// sign-out, spelled as it spells it. The spy only watches the store ask to be
// told.
const listened = jest.spyOn(supabase.auth, 'onAuthStateChange');

type Announcement = Parameters<Parameters<typeof supabase.auth.onAuthStateChange>[0]>[0];

/** The client tells everyone who asked, as it does when a token is renewed or a session ends. */
function clientAnnounces(event: Announcement) {
  // Otherwise "keeps it" would pass with nobody there to be told.
  if (listened.mock.calls.length === 0) throw new Error('The store never asked to be told.');
  for (const [listener] of listened.mock.calls) void listener(event, null);
}

afterEach(() => {
  forgetHandedOver();
});

describe('what one screen hands to the next', () => {
  it('is nothing until something has been handed over', () => {
    expect(handedOver('address')).toBeNull();
    expect(handedOver('name', 'user-anna')).toBeNull();
  });

  it('is there for the next screen, and still there when it asks again', () => {
    handOver('address', 'anna@example.com');

    expect(handedOver('address')).toBe('anna@example.com');
    expect(handedOver('address')).toBe('anna@example.com');
  });

  it('is what was handed over last, an empty field included', () => {
    handOver('address', 'anna@example.com');
    handOver('address', '');

    expect(handedOver('address')).toBe('');
  });

  it('is kept apart by what it is, and by whom it is about', () => {
    handOver('name', 'Anna Weber', 'user-anna');
    handOver('username', 'anna', 'user-anna');
    handOver('name', 'Ben Okafor', 'user-ben');

    expect(handedOver('name', 'user-anna')).toBe('Anna Weber');
    expect(handedOver('username', 'user-anna')).toBe('anna');
    expect(handedOver('name', 'user-ben')).toBe('Ben Okafor');
    expect(handedOver('username', 'user-ben')).toBeNull();
    expect(handedOver('address')).toBeNull();
  });

  it('is forgotten when anyone signs out, and only then', () => {
    handOver('address', 'anna@example.com');
    handOver('name', 'Anna Weber', 'user-anna');

    clientAnnounces('SIGNED_IN');
    clientAnnounces('TOKEN_REFRESHED');
    expect(handedOver('address')).toBe('anna@example.com');
    expect(handedOver('name', 'user-anna')).toBe('Anna Weber');

    clientAnnounces('SIGNED_OUT');
    expect(handedOver('address')).toBeNull();
    expect(handedOver('name', 'user-anna')).toBeNull();
  });
});
