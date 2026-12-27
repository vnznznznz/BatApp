import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { FlightPath } from '@/components/flight-path';
import { Screen } from '@/components/screen';
import { Text } from '@/components/text';
import { Colors, Spacing } from '@/constants/theme';
import { cityName, describeCity } from '@/features/cities/search';
import { correspondentName, readMessage, type Letter } from '@/features/messages/messages';
import { AccountClosedActions } from '@/features/profile/account-closed';
import { blockCourier } from '@/features/safety/safety';
import { flightProgress } from '@/lib/flight';
import { announce } from '@/lib/announce';
import { confirmAction } from '@/lib/confirm';
import { formatDistance, formatDuration, formatTimestamp } from '@/lib/format';
import { handOver } from '@/lib/handover';
import { messageOf } from '@/lib/rpc-error';
import { useNow } from '@/lib/use-now';
import { useRefreshAt } from '@/lib/use-refresh-at';
import { useRemote } from '@/lib/use-remote';
import { useScreenFocused } from '@/lib/use-screen-focused';

/**
 * One letter, whole.
 *
 * Opening a received letter marks it read - on the server, for the recipient's
 * own inbox, and never for the sender. A letter you sent that is still in the
 * air shows its countdown, and lands on screen when it lands.
 */
export default function LetterScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { id } = useLocalSearchParams<{ id: string }>();
  const load = useCallback(() => readMessage(id), [id]);
  const letter = useRemote(load);
  const now = useNow(1000);
  const focused = useScreenFocused();
  const { reload, refresh } = letter;
  const [blocking, setBlocking] = useState(false);
  const [blockError, setBlockError] = useState<string | null>(null);

  // Refused: deleted with an account, or hidden by a block - on the first load
  // or on a reload after it had loaded. Whatever was on screen is no longer the
  // courier's to read, and there is nothing left to wait for. (Found in review:
  // going back from a report that blocked its sender showed the hidden letter
  // again, and a letter gone while in the air was fetched again every minute.)
  const gone = letter.reason === 'message_not_found';

  const landsAt =
    !gone && letter.data && !letter.data.delivered ? letter.data.deliverAt.getTime() : null;

  // Fetching again once the arrival time passes is what lands it.
  useRefreshAt(landsAt, letter.settledAt, reload);

  if (gone) {
    return (
      <Screen center edges={['bottom']} style={styles.screen}>
        <Text variant="body" tone="secondary" center>
          This letter is no longer here.
        </Text>
        <View style={styles.actions}>
          <Button
            label="Back to your letters"
            variant="secondary"
            onPress={() => router.dismissTo('/letters')}
          />
        </View>
      </Screen>
    );
  }

  if (!letter.data) {
    return (
      <Screen center edges={['bottom']} style={styles.screen}>
        {letter.error ? (
          <>
            <Text variant="body" tone="danger" center>
              {letter.error}
            </Text>
            <View style={styles.actions}>
              {/* Asked again, a suspended account would only be refused
                  again. (Found in the browser.) */}
              {letter.reason === 'account_suspended' ? (
                <AccountClosedActions />
              ) : (
                <Button
                  label="Try again"
                  variant="secondary"
                  loading={letter.isRefreshing}
                  onPress={() => void refresh()}
                />
              )}
            </View>
          </>
        ) : (
          <ActivityIndicator color={Colors.textMuted} />
        )}
      </Screen>
    );
  }

  const data = letter.data;
  const received = data.direction === 'received';
  const handle = `@${data.other.username}`;

  function confirmBlock() {
    confirmAction({
      title: `Block ${handle}?`,
      message:
        'Your friendship ends and they cannot ask again. Their letters - this one too - are ' +
        'hidden from you; yours stay with them. They are not told, though they may notice. ' +
        'Blocking alone tells no one: to tell the person who runs Night Courier, report the ' +
        'letter instead - a report can block them as well.',
      confirmLabel: 'Block',
      cancelLabel: 'Cancel',
      destructive: true,
      onConfirm: () => void block(),
    });
  }

  async function block() {
    setBlocking(true);
    setBlockError(null);
    try {
      await blockCourier(data.other.id);
      announce(`${handle} is blocked.`);
      // The letter is hidden now; there is nothing left here to show. To the list
      // by name, not one step back - and only if this is still in front: by the
      // time the block is made, the courier may have gone on somewhere else.
      if (navigation.isFocused()) router.dismissTo('/letters');
    } catch (caught) {
      const problem = messageOf(caught);
      setBlockError(problem);
      announce(problem);
    } finally {
      setBlocking(false);
    }
  }

  return (
    <Screen scroll edges={['bottom']} style={styles.screen}>
      <Text variant="caption" tone="secondary">
        {received ? 'From' : 'To'}
      </Text>
      <Text variant="title">{correspondentName(data.other)}</Text>
      <Text variant="caption" tone="muted">
        @{data.other.username}
      </Text>

      <Card style={styles.card}>
        <Text variant="body" selectable>
          {data.body}
        </Text>
      </Card>

      {/* Only the sender ever sees a letter in the air: the recipient learns of
          it when it lands. */}
      {!data.delivered ? (
        <View style={styles.path}>
          <FlightPath
            from={cityName(data.origin)}
            to={cityName(data.destination)}
            progress={flightProgress(data.sentAt, data.deliverAt, now)}
            active={focused}
          />
        </View>
      ) : null}

      <View style={styles.meta}>
        {describeJourney(data, now).map((line) => (
          <Text key={line} variant="caption" tone="secondary" style={styles.line}>
            {line}
          </Text>
        ))}
      </View>

      {received ? (
        <>
          <View style={styles.actions}>
            {/* With their name: if the friendship has ended since the letter
                came, compose can say who it is that can no longer be written
                to. (Found in the browser.) */}
            <Button
              label="Write back"
              disabled={blocking}
              onPress={() => {
                handOver('name', correspondentName(data.other), data.other.id);
                router.push({ pathname: '/compose', params: { to: data.other.id } });
              }}
            />
          </View>

          {/* Apart from writing back, and quieter: what to do about a letter that should not
              have been sent. */}
          <View style={styles.safety}>
            {blockError ? (
              <Text variant="caption" tone="danger">
                {blockError}
              </Text>
            ) : null}
            <Button
              label="Report this letter"
              variant="ghost"
              disabled={blocking}
              onPress={() => {
                handOver('username', data.other.username, data.other.id);
                router.push({
                  pathname: '/report',
                  params: { letter: data.id, courier: data.other.id },
                });
              }}
            />
            <Button
              label={`Block ${handle}`}
              variant="ghost"
              loading={blocking}
              onPress={confirmBlock}
            />
          </View>
        </>
      ) : null}
    </Screen>
  );
}

/** Where the letter went, and when - in the past tense once it has landed. */
function describeJourney(letter: Letter, now: number): string[] {
  const from = describeCity(letter.origin);
  const to = describeCity(letter.destination);
  const distance = formatDistance(letter.distanceKm);
  const duration = formatDuration(letter.deliverAt.getTime() - letter.sentAt.getTime());

  if (!letter.delivered) {
    const remaining = letter.deliverAt.getTime() - now;
    const landing =
      remaining > 0 ? `Lands in ${formatDuration(remaining)}` : 'Landing any moment now';
    return [
      `Flying ${distance} from ${from} to ${to}.`,
      `Sent ${formatTimestamp(letter.sentAt)}. ${landing}, at ${formatTimestamp(letter.deliverAt)}.`,
    ];
  }

  return [
    `Flew ${distance} from ${from} to ${to}, in ${duration}.`,
    `Sent ${formatTimestamp(letter.sentAt)}. Landed ${formatTimestamp(letter.deliverAt)}.`,
  ];
}

const styles = StyleSheet.create({
  screen: { paddingTop: Spacing.sm, paddingBottom: Spacing.xl },
  card: { marginTop: Spacing.lg },
  meta: { marginTop: Spacing.lg, gap: Spacing.xs },
  path: { marginTop: Spacing.lg },
  line: { lineHeight: 19 },
  actions: { alignSelf: 'stretch', marginTop: Spacing.xl, gap: Spacing.sm },
  safety: {
    alignSelf: 'stretch',
    marginTop: Spacing.xl,
    paddingTop: Spacing.md,
    gap: Spacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
  },
});
