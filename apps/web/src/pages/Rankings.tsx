import { useState } from 'react';
import { Card, EmptyState, Grid, Heading, Link, PageHeader, SimpleTable, Stack, Text, Toggle } from '@mozabes/ygg-ui';
import { Logo, MineDot, useLeagueData, useNames } from '@mozabes/ygg-sports/ui';
import type { Poll } from '@ygg-ncaaf/shared';
import { usePrefs } from '../lib/prefs';

/** Movement since last week: "▲3", "▼2", "new", or nothing. */
function Move({ rank, previous }: { rank: number; previous: number }) {
  if (!previous || previous > 25) return <Text as="span" size="xSmall" mono tone="muted">new</Text>;
  const d = previous - rank;
  if (d === 0) return null;
  return (
    <Text as="span" size="xSmall" mono tone={d > 0 ? 'accent' : 'muted'}>
      {d > 0 ? `▲${d}` : `▼${-d}`}
    </Text>
  );
}

/** The polls: the College Football Playoff committee's rankings, the AP Top 25 and the coaches. */
export function Rankings() {
  const { data, isPending, error } = useLeagueData<Poll[]>('/rankings');
  const { teams } = usePrefs();
  const { team } = useNames();
  const polls = data ?? [];
  const [id, setId] = useState<string | null>(null);
  const poll = polls.find((p) => p.id === id) ?? polls[0];
  return (
    <Stack gap="3xLarge">
      <PageHeader
        title="The Rankings"
        size="4xLarge"
        subtitle={poll ? `${poll.name} · ${poll.week}` : undefined}
        actions={
          polls.length > 1 ? (
            <Stack direction="row" gap="small" wrap role="group" aria-label="Poll">
              {polls.map((p) => (
                <Toggle key={p.id} pressed={poll?.id === p.id} onPressedChange={() => setId(p.id)}>
                  {p.id === 'cfp' ? 'Playoff' : p.id === 'ap' ? 'AP' : 'Coaches'}
                </Toggle>
              ))}
            </Stack>
          ) : undefined
        }
      />
      {isPending && <Text tone="muted">Loading…</Text>}
      {error && <EmptyState title="Couldn’t load the rankings" />}
      {data && polls.length === 0 && <EmptyState title="No rankings yet" description="The first polls come out in August." />}
      {poll && (
        <Stack gap="large">
          <Heading level={2} size="xLarge">{poll.name}</Heading>
          <Grid minColumnWidth="30rem" gap="large">
            {[poll.rows.slice(0, 13), poll.rows.slice(13)].filter((r) => r.length > 0).map((rows, k) => (
              <Card key={k} role="group" className="standings-card" aria-label={k === 0 ? 'First to thirteenth' : 'Fourteenth to twenty-fifth'}>
                <SimpleTable bordered={false} header="rule" verticalAlign="middle" mono>
                  <thead>
                    <tr>
                      <th>
                        <Stack direction="row" align="center" gap="small" as="span">
                          <span className="seed">#</span>
                          Team
                        </Stack>
                      </th>
                      <th data-align="end">Record</th>
                      {poll.id !== 'cfp' && <th data-align="end">Points</th>}
                      <th data-align="end">Last</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.team} data-highlight={teams.includes(r.team) || undefined}>
                        <td>
                          <Stack direction="row" align="center" gap="small">
                            <Text as="span" size="small" weight="semibold" tone="faint" className="seed">{r.rank}</Text>
                            <Logo abbr={r.team} size={28} />
                            <Link href={`/teams/${r.team}`} data-row-link className="plain">
                              <Text as="span" size="small" weight="semibold" tone="inherit">{team(r.team)?.name ?? r.team}</Text>
                            </Link>
                            {r.firstPlace > 0 && <Text as="span" size="xSmall" mono tone="muted">({r.firstPlace})</Text>}
                            {teams.includes(r.team) && <MineDot />}
                          </Stack>
                        </td>
                        <td data-align="end">{r.record}</td>
                        {poll.id !== 'cfp' && <td data-align="end">{r.points || ''}</td>}
                        <td data-align="end"><Move rank={r.rank} previous={r.previous} /></td>
                      </tr>
                    ))}
                  </tbody>
                </SimpleTable>
              </Card>
            ))}
          </Grid>
        </Stack>
      )}
      {poll && (
        <Text size="small" tone="muted" className="narrow-copy">
          {poll.id === 'cfp'
            ? 'The selection committee’s ranking. The twelve-team Playoff takes the five best conference champions and the next seven.'
            : 'First-place votes in brackets.'}{' '}
          <MineDot /> teams you follow.
        </Text>
      )}
    </Stack>
  );
}
