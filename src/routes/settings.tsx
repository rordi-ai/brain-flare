import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { VStack } from '@astryxdesign/core/VStack'
import { HStack } from '@astryxdesign/core/HStack'
import { Card } from '@astryxdesign/core/Card'
import { Heading } from '@astryxdesign/core/Heading'
import { Divider } from '@astryxdesign/core/Divider'
import { TextInput } from '@astryxdesign/core/TextInput'
import { Switch } from '@astryxdesign/core/Switch'
import { Button } from '@astryxdesign/core/Button'
import { PageHeader } from '../components/AppLayout'

export const Route = createFileRoute('/settings')({
  component: Settings,
})

function Settings() {
  const [name, setName] = useState('Ben Freed')
  const [email, setEmail] = useState('b3nfreed@gmail.com')
  const [dailyReminders, setDailyReminders] = useState(true)
  const [publicProfile, setPublicProfile] = useState(false)

  return (
    <VStack gap={6} align="stretch" maxWidth={640}>
      <PageHeader title="Settings" subtitle="Manage your account and study preferences." />

      <Card variant="default" padding={6}>
        <VStack gap={5} align="stretch">
          <Heading level={3}>Profile</Heading>
          <TextInput label="Display name" value={name} onChange={setName} />
          <TextInput label="Email" type="email" value={email} onChange={setEmail} />
          <Divider />
          <Heading level={3}>Preferences</Heading>
          <Switch
            label="Daily study reminders"
            description="Get a nudge when cards are due."
            value={dailyReminders}
            onChange={(checked) => setDailyReminders(checked)}
          />
          <Switch
            label="Public profile"
            description="Let others see your deck stats."
            value={publicProfile}
            onChange={(checked) => setPublicProfile(checked)}
          />
          <Divider />
          <HStack gap={3} justify="end">
            <Button label="Cancel" variant="ghost" />
            <Button label="Save changes" variant="primary" />
          </HStack>
        </VStack>
      </Card>
    </VStack>
  )
}
