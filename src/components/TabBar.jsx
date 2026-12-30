import { useExam } from '../examContext.js'
import { TEXT } from '../constants/text.js'
import { IconHome, IconBook, IconBolt, IconFile, IconList } from './icons.jsx'

export default function TabBar({ routeKey }) {
  const { href } = useExam()
  const tabs = [
    { path: '/', label: TEXT.common.home, Icon: IconHome, active: routeKey === '' },
    { path: '/subjects', label: TEXT.common.subjects, Icon: IconBook, active: ['subjects', 'subject', 'topic'].includes(routeKey) },
    { path: '/setup/full', label: TEXT.navigation.mockTab, Icon: IconBolt, active: routeKey === 'setup', center: true },
    { path: '/pyq', label: TEXT.common.pyqs, Icon: IconFile, active: routeKey === 'pyq' },
    { path: '/syllabus', label: TEXT.common.syllabus, Icon: IconList, active: routeKey === 'syllabus' }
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