import { createFileRoute } from '@tanstack/react-router'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Card } from '@astryxdesign/core/Card'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <VStack gap={6} padding={8} align="start">
      <HStack gap={3} align="center">
        <Heading level={1}>brain-flare</Heading>
        <Badge variant="success" label="Astryx wired" />
      </HStack>

      <Text color="secondary">
        Vite + React 19 + TanStack Router, styled with the Astryx design system.
        This screen only uses Astryx primitives — no ad-hoc CSS.
      </Text>

      <Card variant="muted" padding={6} width={420}>
        <VStack gap={4} align="start">
          <Heading level={3}>It works</Heading>
          <Text>
            Components come from <code>@astryxdesign/core</code> as a packaged,
            typed boundary — the guardrail against UI drift.
          </Text>
          <HStack gap={3}>
            <Button label="Primary" variant="primary" />
            <Button label="Ghost" variant="ghost" />
          </HStack>
        </VStack>
      </Card>
    </VStack>
  )
}
