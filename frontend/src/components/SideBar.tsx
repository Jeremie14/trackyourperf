import { useNavigate } from 'react-router-dom'
import Icon, { type IconName } from './Icon'
import './SideBar.css'

export type Page = 'dashboard' | 'boards' | 'profile' | 'settings'

interface SideBarProps {
    activePage: Page
    labels: Record<Page | 'logout', string>
    onPageChange: (page: Page) => void
    onLogout: () => void
}

const navigationItems: {
    page: Page
    icon: IconName
}[] = [
    { page: 'dashboard', icon: 'home' },
    { page: 'boards', icon: 'boards' },
    { page: 'profile', icon: 'profile' },
    { page: 'settings', icon: 'settings' }
]

export default function SideBar({ activePage, labels, onPageChange, onLogout }: SideBarProps) {
    const navigate = useNavigate()

    return (
        <aside className="db-sidebar">

            <button
                type="button"
                className="db-brand"
                onClick={() => navigate('/')}
            >
                Conquer<span>X</span>
            </button>

            <nav className="db-navigation">

                {navigationItems.map(item => (
                    <button
                        type="button"
                        key={item.page}
                        className={activePage === item.page ? 'db-nav-item active' : 'db-nav-item'}
                        aria-current={activePage === item.page ? 'page' : undefined}
                        onClick={() => onPageChange(item.page)}
                    >
                        <Icon name={item.icon} size={21} />
                        <span>{labels[item.page]}</span>
                    </button>
                ))}

            </nav>

            <div className="db-sidebar-bottom">

                <button
                    type="button"
                    className="db-nav-item db-logout"
                    onClick={() => onLogout()}
                >
                    <Icon name="logout" size={21} />
                    <span>{labels.logout}</span>
                </button>

            </div>

        </aside>
    )
}
