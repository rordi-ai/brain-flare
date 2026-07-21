import { createFileRoute } from '@tanstack/react-router'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Grid } from '@astryxdesign/core/Grid'
import { Card } from '@astryxdesign/core/Card'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Badge } from '@astryxdesign/core/Badge'
import { StatusDot } from '@astryxdesign/core/StatusDot'
import { ProgressBar } from '@astryxdesign/core/ProgressBar'
import { Divider } from '@astryxdesign/core/Divider'
import { Table } from '@astryxdesign/core/Table'
import { PageHeader } from '../components/AppLayout'

export const Route = createFileRoute('/')({
  component: Dashboard,
})

const STATS = [
  { label: 'Active decks', value: '128', delta: '+12 this week', tone: 'success' as const },
  { label: 'Cards reviewed', value: '4,207', delta: '+8.4%', tone: 'success' as const },
  { label: 'Retention', value: '91%', delta: '+2 pts', tone: 'success' as const },
  { label: 'Due today', value: '36', delta: '6 overdue', tone: 'warning' as const },
]

type Run = Record<string, unknown> & {
  deck: string
  status: string
  accuracy: string
  when: string
}

const RUNS: Run[] = [
  { deck: 'Neuroanatomy', status: 'complete', accuracy: '94%', when: '2m ago' },
  { deck: 'Spanish B2', status: 'complete', accuracy: '88%', when: '1h ago' },
  { deck: 'System Design', status: 'in-progress', accuracy: '—', when: 'now' },
  { deck: 'Kanji N3', status: 'failed', accuracy: '61%', when: '3h ago' },
]

const statusVariant: Record<string, 'success' | 'warning' | 'error' | 'info' | 'neutral'> = {
  complete: 'success',
  'in-progress': 'info',
  failed: 'error',
}

function Dashboard() {
  return (
    <VStack gap={6} align="stretch">
      <PageHeader
        title="Dashboard"
        subtitle="Your review activity and deck health at a glance."
      />

      <Grid columns={4} gap={4}>
        {STATS.map((s) => (
          <Card key={s.label} variant="default" padding={5}>
            <VStack gap={2} align="start">
              <Text size="sm" color="secondary">
                {s.label}
              </Text>
              <Heading level={2}>{s.value}</Heading>
              <Badge variant={s.tone} label={s.delta} />
            </VStack>
          </Card>
        ))}
      </Grid>

      <Card variant="default" padding={6}>
        <VStack gap={4} align="stretch">
          <HStack justify="between" align="center">
            <Heading level={3}>Daily goal</Heading>
            <Text size="sm" color="secondary">
              182 / 200 cards
            </Text>
          </HStack>
          <ProgressBar label="Daily goal" value={182} max={200} variant="success" hasValueLabel />
          <Divider />
          <HStack gap={5} wrap="wrap">
            <StatusDot variant="success" label="API healthy" />
            <StatusDot variant="success" label="Sync online" />
            <StatusDot variant="warning" label="Backfill running" isPulsing />
          </HStack>
        </VStack>
      </Card>

      <Card variant="default" padding={6}>
        <VStack gap={4} align="stretch">
          <Heading level={3}>Recent runs</Heading>
          <Table<Run>
            data={RUNS}
            hasHover
            density="balanced"
            columns={[
              { key: 'deck', header: 'Deck' },
              {
                key: 'status',
                header: 'Status',
                renderCell: (r) => (
                  <Badge variant={statusVariant[r.status] ?? 'neutral'} label={r.status} />
                ),
              },
              { key: 'accuracy', header: 'Accuracy' },
              { key: 'when', header: 'When' },
            ]}
          />
        </VStack>
      </Card>
    </VStack>
  )
}
