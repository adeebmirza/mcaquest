import type { ComponentType } from 'react'
import { useExam } from '../examContext.ts'
import { TEXT } from '../constants/text.ts'
import { IconHome, IconBook, IconBolt, IconFile, IconList, IconCollege } from './icons.tsx'

export default function TabBar({ routeKey }: { routeKey: string }) {
  const { href } = useExam()
  const tabs: { path: string; label: string; Icon: ComponentType<{ filled?: boolean }>; active: boolean; center?: boolean }[] = [
    { path: '/', label: TEXT.common.home, Icon: IconHome, active: routeKey === '' },
    { path: '/subjects', label: TEXT.common.subjects, Icon: IconBook, active: ['subjects', 'subject', 'topic'].includes(routeKey) },
    { path: '/setup/full', label: TEXT.navigation.mockTab, Icon: IconBolt, active: routeKey === 'setup', center: true },
    { path: '/pyq', label: TEXT.common.pyqs, Icon: IconFile, active: routeKey === 'pyq' },
    { path: '/syllabus', label: TEXT.common.syllabus, Icon: IconList, active: routeKey === 'syllabus' },
    { path: '/admissions', label: TEXT.common.admissions, Icon: IconCollege, active: routeKey === 'admissions' }
  ]
  return (
    <nav className="tabbar" aria-label={TEXT.navigation.primary}>
      {tabs.map(({ path, label, Icon, active, center }) => (
        <a
          key={path}
          href={href(path)}
          className={`tabbar-item${center ? ' tabbar-mock' : ''}${active ? ' active' : ''}`}
          aria-current={active ? 'page' : undefined}
        >
          <span className="tabbar-ico"><Icon filled={center} /></span>
          <span className="tabbar-label">{label}</span>
        </a>
      ))}
    </nav>
  )
}
