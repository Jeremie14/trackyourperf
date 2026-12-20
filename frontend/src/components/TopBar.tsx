import Icon from './Icon'
import type { Page } from './SideBar'
import './TopBar.css'

export type Language = 'en' | 'fr'

interface TopBarProps {
    activePage: Page
    selectedBoard?: { name: string }
    language: Language
    labels: Record<Page | 'language', string>
    onPageChange: (page: Page) => void
    onLanguageChange: (language: Language) => void
}

export default function TopBar({
    activePage,
    selectedBoard,
    language,
    labels,
    onPageChange,
    onLanguageChange
}: TopBarProps) {
    return (
        <header className="db-topbar">

            <div className="db-breadcrumb">

                <button
                    type="button"
                    onClick={() =>
                        onPageChange(selectedBoard ? 'boards' : activePage)
                    }
                >
                    {labels[activePage]}
                </button>

                {selectedBoard && (
                    <>
                        <Icon name="arrowRight" size={14} />

                        <span>{selectedBoard.name}</span>
                    </>
                )}

            </div>

            <div className="db-topbar-actions">

                <div className="db-language-selector">

                    <Icon name="globe" size={18} />

                    <select
                        aria-label={labels.language}
                        value={language}
                        onChange={event =>
                            onLanguageChange(
                                event.target.value as Language
                            )
                        }
                    >
                        <option value="en">EN</option>
                        <option value="fr">FR</option>
                    </select>

                </div>

                <button
                    type="button"
                    className="db-profile-button"
                    aria-label={labels.profile}
                    onClick={() => onPageChange('profile')}
                >
                    <Icon name="profile" size={21} />
                </button>

            </div>

        </header>
    )
}
