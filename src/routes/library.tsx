import { createFileRoute } from '@tanstack/react-router'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Card } from '@astryxdesign/core/Card'
import { Text } from '@astryxdesign/core/Text'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { Table } from '@astryxdesign/core/Table'
import { ProgressBar } from '@astryxdesign/core/ProgressBar'
import { PageHeader } from '../components/AppLayout'

export const Route = createFileRoute('/library')({
  component: Library,
})

type DeckTag = 'purple' | 'blue' | 'teal' | 'orange' | 'green'

type Deck = Record<string, unknown> & {
  name: string
  subject: string
  cards: number
  mastery: number
  tag: DeckTag
}

const DECKS: Deck[] = [
  { name: 'Neuroanatomy', subject: 'Medicine', cards: 340, mastery: 94, tag: 'purple' },
  { name: 'Spanish B2', subject: 'Language', cards: 512, mastery: 88, tag: 'blue' },
  { name: 'System Design', subject: 'Engineering', cards: 96, mastery: 47, tag: 'teal' },
  { name: 'Kanji N3', subject: 'Language', cards: 640, mastery: 61, tag: 'orange' },
  { name: 'Organic Chem', subject: 'Chemistry', cards: 288, mastery: 73, tag: 'green' },
]

function Library() {
  return (
    <VStack gap={6} align="stretch">
      <HStack justify="between" align="center">
        <PageHeader title="Library" subtitle="All of your decks in one place." />
        <Button label="New deck" variant="primary" />
      </HStack>

      <Card variant="default" padding={6}>
        <Table<Deck>
          data={DECKS}
          hasHover
          isStriped
          density="spacious"
          columns={[
            {
              key: 'name',
              header: 'Deck',
              renderCell: (d) => <Text weight="medium">{d.name}</Text>,
            },
            {
              key: 'subject',
              header: 'Subject',
              renderCell: (d) => <Badge variant={d.tag} label={d.subject} />,
            },
            { key: 'cards', header: 'Cards' },
            {
              key: 'mastery',
              header: 'Mastery',
              renderCell: (d) => (
                <HStack gap={3} align="center">
                  <div style={{ width: 120 }}>
                    <ProgressBar
                      label={`${d.name} mastery`}
                      value={d.mastery}
                      max={100}
                      variant={d.mastery >= 80 ? 'success' : d.mastery >= 60 ? 'accent' : 'warning'}
                      isLabelHidden
                    />
                  </div>
                  <Text size="sm" color="secondary">
                    {d.mastery}%
                  </Text>
                </HStack>
              ),
            },
          ]}
        />
      </Card>
    </VStack>
  )
}
