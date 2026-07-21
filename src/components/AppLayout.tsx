import { useState, type ComponentType, type ReactNode, type SVGProps } from 'react'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { AppShell } from '@astryxdesign/core/AppShell'
import { SideNav } from '@astryxdesign/core/SideNav'
import { TopNav } from '@astryxdesign/core/TopNav'
import { Item } from '@astryxdesign/core/Item'
import { Icon } from '@astryxdesign/core/Icon'
import { Avatar } from '@astryxdesign/core/Avatar'
import { HStack } from '@astryxdesign/core/HStack'
import { VStack } from '@astryxdesign/core/VStack'
import { Heading } from '@astryxdesign/core/Heading'
import { Text } from '@astryxdesign/core/Text'
import { Badge } from '@astryxdesign/core/Badge'
import { TextInput } from '@astryxdesign/core/TextInput'
import {
  ActivityIcon,
  DashboardIcon,
  FlareMark,
  LibraryIcon,
  SettingsIcon,
} from '../lib/icons'

type NavEntry = {
  to: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const NAV: NavEntry[] = [
  { to: '/', label: 'Dashboard', icon: DashboardIcon },
  { to: '/library', label: 'Library', icon: LibraryIcon },
  { to: '/activity', label: 'Activity', icon: ActivityIcon },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
]

function Brand() {
  return (
    <HStack gap={2} align="center" padding={2}>
      <Icon icon={FlareMark} color="accent" size="lg" />
      <VStack gap={0}>
        <Text weight="bold">brain-flare</Text>
        <Text type="code" size="xsm" color="secondary">
          console
        </Text>
      </VStack>
    </HStack>
  )
}

export function AppLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const [query, setQuery] = useState('')

  const sideNav = (
    <SideNav header={<Brand />} collapsible footer={<Text size="xsm" color="secondary">v0.0.0 · Astryx 0.1.7</Text>}>
      <VStack gap={1} padding={2}>
        {NAV.map((entry) => {
          const isSelected =
            entry.to === '/' ? pathname === '/' : pathname.startsWith(entry.to)
          return (
            <Item
              key={entry.to}
              label={entry.label}
              startContent={<Icon icon={entry.icon} />}
              isSelected={isSelected}
              onClick={() => navigate({ to: entry.to })}
            />
          )
        })}
      </VStack>
    </SideNav>
  )

  const topNav = (
    <TopNav
      heading={<Text weight="bold">{titleFor(pathname)}</Text>}
      endContent={
        <HStack gap={3} align="center">
          <TextInput
            label="Search"
            isLabelHidden
            placeholder="Search…"
            startIcon={<Icon icon="search" />}
            size="sm"
            value={query}
            onChange={setQuery}
          />
          <Badge variant="success" label="All systems go" />
          <Avatar name="Ben Freed" size="small" />
        </HStack>
      }
    />
  )

  return (
    <AppShell height="fill" variant="wash" contentPadding={6} sideNav={sideNav} topNav={topNav}>
      {children}
    </AppShell>
  )
}

function titleFor(pathname: string): string {
  const match = NAV.find((n) =>
    n.to === '/' ? pathname === '/' : pathname.startsWith(n.to),
  )
  return match?.label ?? 'brain-flare'
}

export function PageHeader({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <VStack gap={1} align="start">
      <Heading level={1}>{title}</Heading>
      {subtitle ? <Text color="secondary">{subtitle}</Text> : null}
    </VStack>
  )
}
