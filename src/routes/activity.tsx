import { createFileRoute } from '@tanstack/react-router'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Card } from '@astryxdesign/core/Card'
import { Text } from '@astryxdesign/core/Text'
import { Badge } from '@astryxdesign/core/Badge'
import { Icon } from '@astryxdesign/core/Icon'
import { Divider } from '@astryxdesign/core/Divider'
import { PageHeader } from '../components/AppLayout'

export const Route = createFileRoute('/activity')({
  component: Activity,
})

// `kind` doubles as the Astryx built-in icon name AND the Badge variant
// (both share success/info/warning/error). Icon color needs a separate map
// because IconColor has no `info` (it uses `accent`).
type Kind = 'success' | 'info' | 'warning' | 'error'

type Event = {
  kind: Kind
  title: string
  detail: string
  when: string
}

const iconColor: Record<Kind, 'success' | 'accent' | 'warning' | 'error'> = {
  success: 'success',
  info: 'accent',
  warning: 'warning',
  error: 'error',
}

const EVENTS: Event[] = [
  { kind: 'success', title: 'Neuroanatomy review complete', detail: '94% accuracy over 42 cards', when: '2m ago' },
  { kind: 'info', title: 'New deck imported', detail: 'System Design · 96 cards', when: '1h ago' },
  { kind: 'warning', title: 'Backfill started', detail: 'Re-indexing 3 decks', when: '2h ago' },
  { kind: 'error', title: 'Kanji N3 run failed', detail: 'Accuracy dropped below threshold', when: '3h ago' },
  { kind: 'success', title: 'Daily goal reached', detail: '200 / 200 cards', when: 'Yesterday' },
]

function Activity() {
  return (
    <VStack gap={6} align="stretch">
      <PageHeader title="Activity" subtitle="A live feed of what's happening across your decks." />

      <Card variant="default" padding={6}>
        <VStack gap={0} align="stretch">
          {EVENTS.map((e, i) => (
            <VStack key={e.title} gap={0} align="stretch">
              <HStack gap={4} align="center" paddingBlock={3}>
                <Icon icon={e.kind} color={iconColor[e.kind]} />
                <VStack gap={0} align="start" width="100%">
                  <Text weight="medium">{e.title}</Text>
                  <Text size="sm" color="secondary">
                    {e.detail}
                  </Text>
                </VStack>
                <Badge variant={e.kind} label={e.when} />
              </HStack>
              {i < EVENTS.length - 1 ? <Divider /> : null}
            </VStack>
          ))}
        </VStack>
      </Card>
    </VStack>
  )
}
