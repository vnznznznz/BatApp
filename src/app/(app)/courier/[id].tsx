import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Colors, Spacing } from '@/constants/theme';
import {
  acceptFriend,
  declineRequest,
  describeRoute,
  describeStanding,
  fetchFriendships,
  friendName,
  removeFriend,
  withdrawRequest,
  type Friendship,
} from '@/features/friends/friends';
import { AccountClosedActions } from '@/features/profile/account-closed';
import { useProfile } from '@/features/profile/use-profile';
import { blockCourier } from '@/features/safety/safety';
import { announce } from '@/lib/announce';
import { confirmAction } from '@/lib/confirm';
import { handOver } from '@/lib/handover';
import { tapOver } from '@/lib/quiet';
import { messageOf } from '@/lib/rpc-error';
import { useRemote } from '@/lib/use-remote';

type Busy = 'accept' | 'end' | 'block';

/**
 * One courier from the friends list: who they are to you, what you can do -
 * and, apart from the rest, how to block or report them.
 *
 * Everything shown comes from `list_friends`, so it is exactly what the server
 * lets you know about them: a courier you have asked shows only a username.
 */
export default function CourierScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const list = useRemote(fetchFriendships);
  const { reload, refresh } = list;
  // The city picker, opened from here, saves the city itself and pops back:
  // what this page says about a city of the courier's own is read again each
  // time it comes back into view - by the hook itself, which the page used to
  // repeat. (Found in the merged tree.)
  const { profile } = useProfile();
  const [busy, setBusy] = useState<Busy | null>(null);
  const [error, setError] = useState<string | null>(null);

  const friendship = list.data?.find((entry) => entry.friend.id === id) ?? null;

  if (!list.data || !friendship) {
    return (
      <Screen center edges={['bottom']} style={styles.screen}>
        {list.data ? (
          <>
            <Text variant="body" tone="secondary" center>
              This courier is no longer among your friends or requests.
            </Text>
            <View style={styles.actions}>
              <Button
                label="Back to friends"
                variant="secondary"
                onPress={() => router.dismissTo('/friends')}
              />
            </View>
          </>
        ) : list.error ? (
          <>
            <Text variant="body" tone="danger" center>
              {list.error}
            </Text>
            <View style={styles.actions}>
              {/* Asked again, a suspended account would only be refused
                  again. (Found in the browser.) */}
              {list.reason === 'account_suspended' ? (
                <AccountClosedActions />
              ) : (
                <Button label="Try again" variant="secondary" onPress={() => void refresh()} />
              )}
            </View>
          </>
        ) : (
          <ActivityIndicator color={Colors.textMuted} />
        )}
      </Screen>
    );
  }

  const { friend } = friendship;
  const name = friendName(friend);
  const handle = `@${friend.username}`;

  /** Runs an action; `leaves` when the friendship will be gone afterwards. */
  async function run(action: Busy, work: () => Promise<unknown>, said: string, leaves: boolean) {
    // What comes after it - the list, or other buttons here - is not for the
    // second half of a double tap: two quick taps on Accept opened a letter to
    // them. (Found in the browser.)
    const over = tapOver();
    setBusy(action);
    setError(null);
    try {
      await work();
      announce(said);
      await over;
      // To the list by name rather than one step back, and only if this page is
      // still in front: by now the courier may have gone on somewhere else -
      // back to the roost, even, where `/friends` is no longer in the stack.
      if (leaves && navigation.isFocused()) router.dismissTo('/friends');
      else await reload();
    } catch (caught) {
      const problem = messageOf(caught);
      setError(problem);
      announce(problem);
      await over;
      await reload();
    } finally {
      setBusy(null);
    }
  }

  function confirmEnd(current: Friendship) {
    if (current.status === 'pending') {
      // Withdrawing has a call of its own: if they said yes a moment ago,
      // removeFriend would end the new friendship without the question below.
      // Refused instead, the page stays and shows them as the friend they are.
      // Declining has one too: if they took the request back a moment ago,
      // removeFriend would say a friendship had ended that never began.
      // (Found in review.)
      if (current.direction === 'incoming') {
        void run('end', () => declineRequest(current.id), `Declined ${handle}.`, true);
      } else {
        void run(
          'end',
          () => withdrawRequest(current.id, friend.username),
          `Withdrew your request to ${handle}.`,
          true,
        );
      }
      return;
    }
    confirmAction({
      title: `Stop being friends with ${name}?`,
      message:
        'Neither of you will be able to send the other letters. Letters already in the air ' +
        'still arrive, and the letters you have exchanged stay where they are.',
      confirmLabel: 'Remove',
      cancelLabel: 'Keep',
      destructive: true,
      onConfirm: () =>
        void run(
          'end',
          () => removeFriend(current.id),
          `You and ${name} are no longer friends.`,
          true,
        ),
    });
  }

  function confirmBlock() {
    confirmAction({
      title: `Block ${handle}?`,
      message:
        'Any friendship or request between you ends, and they cannot ask again. Their ' +
        'letters, already here or still in the air, are hidden from you; yours stay with ' +
        'them. They are not told, though they may notice. Blocking alone tells no one: to ' +
        'tell the person who runs Night Courier, report them instead - a report can block ' +
        'them as well.',
      confirmLabel: 'Block',
      cancelLabel: 'Cancel',
      destructive: true,
      onConfirm: () =>
        void run('block', () => blockCourier(friend.id), `${handle} is blocked.`, true),
    });
  }

  // Without a city of their own no bat can leave, so Write a letter is off -
  // beside the friend's city, which looks like the reason but is not. Nothing
  // is said while the profile is unknown. A route means a city all the same:
  // the two are read side by side as the page comes back, and either may
  // answer first.
  const noCityOfYourOwn =
    friendship.status === 'accepted' && profile !== null && !profile.city && !friendship.route;

  const endLabel =
    friendship.status === 'accepted'
      ? 'Remove friend'
      : friendship.direction === 'incoming'
        ? 'Decline'
        : 'Withdraw request';

  return (
    <Screen scroll edges={['bottom']} style={styles.screen}>
      <Text variant="title">{name}</Text>
      {friend.displayName ? (
        <Text variant="caption" tone="muted">
          {handle}
        </Text>
      ) : null}

      <View style={styles.facts}>
        <Text variant="caption" tone="secondary">
          {describeStanding(friendship)}
        </Text>
        {friendship.status === 'accepted' ? (
          <Text variant="caption" tone="secondary" style={styles.line}>
            {describeRoute(friendship)}
          </Text>
        ) : null}
      </View>

      <View style={styles.actions}>
        {/* With their name, as Write back gives it: if the friendship ends
            before compose has asked who is a friend, compose can say who it
            is that can no longer be written to. (Found in the browser.) */}
        {friendship.status === 'accepted' ? (
          <Button
            label="Write a letter"
            disabled={busy !== null || !friendship.route}
            onPress={() => {
              handOver('name', name, friend.id);
              router.push({ pathname: '/compose', params: { to: friend.id } });
            }}
          />
        ) : null}
        {noCityOfYourOwn ? (
          <>
            <Text variant="caption" tone="secondary" style={styles.line}>
              You have not chosen your city yet, so your bats cannot carry a letter anywhere. Choose
              it here, or in your profile.
            </Text>
            <Button
              label="Choose your city"
              variant="secondary"
              disabled={busy !== null}
              onPress={() => router.push('/city-picker')}
            />
          </>
        ) : null}
        {friendship.status === 'pending' && friendship.direction === 'incoming' ? (
          <Button
            label="Accept"
            loading={busy === 'accept'}
            disabled={busy !== null}
            onPress={() =>
              void run(
                'accept',
                () => acceptFriend(friendship.id),
                `You and ${handle} are now friends.`,
                false,
              )
            }
          />
        ) : null}
        <Button
          label={endLabel}
          variant="secondary"
          loading={busy === 'end'}
          disabled={busy !== null}
          onPress={() => confirmEnd(friendship)}
        />
      </View>

      {error ? (
        <Text variant="caption" tone="danger" style={styles.error}>
          {error}
        </Text>
      ) : null}

      <View style={styles.safety}>
        <Text variant="caption" tone="secondary" accessibilityRole="header">
          Safety
        </Text>
        <Text variant="caption" tone="muted" style={styles.line}>
          Blocking ends any friendship or request between you, hides their letters from you and
          stops them asking again; {handle} is not told. Reporting tells the person who runs Night
          Courier, who does not tell {handle} who reported them, unless the law requires it.
        </Text>
        <Button
          label={`Block ${handle}`}
          variant="danger"
          loading={busy === 'block'}
          disabled={busy !== null}
          onPress={confirmBlock}
        />
        <Button
          label={`Report ${handle}`}
          variant="ghost"
          disabled={busy !== null}
          onPress={() => {
            handOver('username', friend.username, friend.id);
            router.push({ pathname: '/report', params: { courier: friend.id } });
          }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  screen: { paddingTop: Spacing.sm, paddingBottom: Spacing.xl },
  facts: { marginTop: Spacing.md, gap: Spacing.xs },
  line: { lineHeight: 19 },
  actions: { alignSelf: 'stretch', marginTop: Spacing.xl, gap: Spacing.sm },
  error: { marginTop: Spacing.md },
  safety: {
    marginTop: Spacing.xl,
    paddingTop: Spacing.lg,
    gap: Spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
});
