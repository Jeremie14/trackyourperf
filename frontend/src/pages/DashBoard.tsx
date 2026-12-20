import { useEffect, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon, { type BoardType } from '../components/Icon'
import SideBar, { type Page } from '../components/SideBar'
import './DashBoard.css'

type Language = 'en' | 'fr'

type DistanceUnit = 'km' | 'mi' | 'm'

type WeightUnit = 'lbs' | 'kg'

type MuscleGroup =
    | 'biceps'
    | 'triceps'
    | 'shoulders'
    | 'forearms'
    | 'back'
    | 'chest'
    | 'abs'
    | 'quadriceps'
    | 'hamstrings'
    | 'calves'

interface Activity {
    id: string
    date: string
    distance: number
    duration: number
    pace: number
    selected: boolean
}

interface ExerciseSet {
    id: string
    weight: number
    reps: number
}

interface Workout {
    id: string
    date: string
    sets: ExerciseSet[]
}

interface Exercise {
    id: string
    name: string
    selected: boolean
    workouts: Workout[]
}

interface MuscleBoard {
    id: string
    muscleGroup: MuscleGroup
    weightUnit: WeightUnit
    exercises: Exercise[]
}

interface Board {
    id: string
    name: string
    description: string
    type: BoardType
    distanceUnit: DistanceUnit | null
    createdAt: string
    activities: Activity[]
    muscleBoards: MuscleBoard[]
}

interface BoardForm {
    name: string
    description: string
    type: BoardType
    distanceUnit: DistanceUnit
}

const STORAGE_KEY = 'conquerx-boards-v1'
const LANGUAGE_KEY = 'conquerx-language'

const boardTypes: BoardType[] = [
    'running',
    'strength',
    'cycling',
    'swimming',
    'hiking'
]

const initialBoardForm: BoardForm = {
    name: '',
    description: '',
    type: 'running',
    distanceUnit: 'km'
}

const translations = {
    en: {
        dashboard: 'Dashboard',
        boards: 'Boards',
        profile: 'Profile',
        settings: 'Settings',
        logout: 'Log out',
        myBoards: 'My boards',
        dashboardSubtitle: 'Track your progress. Conquer your limits.',
        newBoard: 'New board',
        createBoard: 'Create a board',
        editBoard: 'Edit board',
        deleteBoard: 'Delete board',
        boardName: 'Board name',
        boardNamePlaceholder: 'e.g. Running 5K',
        boardType: 'Board type',
        description: 'Description',
        descriptionPlaceholder: 'Describe your objectives...',
        optional: 'Optional',
        distanceUnit: 'Distance unit',
        kilometers: 'Kilometers',
        miles: 'Miles',
        meters: 'Meters',
        cancel: 'Cancel',
        create: 'Create board',
        save: 'Save changes',
        delete: 'Delete',
        running: 'Running',
        strength: 'Strength training',
        cycling: 'Cycling',
        swimming: 'Swimming',
        hiking: 'Hiking',
        activities: 'Activities',
        muscleGroups: 'Muscle groups',
        noBoards: 'Your journey starts here.',
        noBoardsDescription: 'Create your first board and start tracking your performance.',
        deleteTitle: 'Delete this board?',
        deleteWarning: 'All activities, exercises and performance history associated with this board will be permanently deleted.',
        backToBoards: 'Back to boards',
        overview: 'Overview',
        noActivities: 'No activities yet',
        noMuscleBoards: 'No muscle groups yet',
        noActivitiesDescription: 'Your activity history and performance charts will appear here.',
        noMuscleBoardsDescription: 'Your muscle groups and exercises will appear here.',
        language: 'Language',
        english: 'English',
        french: 'French',
        profileDescription: 'Manage your personal information.',
        settingsDescription: 'Customize your ConquerX experience.',
        comingSoon: 'Coming soon',
        profileComingSoon: 'Profile management will be available when authentication is connected.',
        createdAt: 'Created on',
        nameRequired: 'Please enter a board name.',
        storageError: 'Your changes could not be saved locally.',
        typeLocked: 'The board type cannot be changed after creation.',
        logoutTitle: 'Log out?',
        logoutDescription: 'Your locally saved boards will remain available on this browser.',
        close: 'Close',
        noDescription: 'No description',
        totalBoards: 'Total boards',
        boardDetails: 'Board details'
    },
    fr: {
        dashboard: 'Tableau de bord',
        boards: 'Boards',
        profile: 'Profil',
        settings: 'Paramètres',
        logout: 'Déconnexion',
        myBoards: 'Mes boards',
        dashboardSubtitle: 'Suivez votre progression. Repoussez vos limites.',
        newBoard: 'Nouveau board',
        createBoard: 'Créer un board',
        editBoard: 'Modifier le board',
        deleteBoard: 'Supprimer le board',
        boardName: 'Nom du board',
        boardNamePlaceholder: 'Ex. Course 5 km',
        boardType: 'Type de board',
        description: 'Description',
        descriptionPlaceholder: 'Décrivez vos objectifs...',
        optional: 'Facultatif',
        distanceUnit: 'Unité de distance',
        kilometers: 'Kilomètres',
        miles: 'Miles',
        meters: 'Mètres',
        cancel: 'Annuler',
        create: 'Créer le board',
        save: 'Enregistrer',
        delete: 'Supprimer',
        running: 'Course',
        strength: 'Musculation',
        cycling: 'Vélo',
        swimming: 'Natation',
        hiking: 'Randonnée',
        activities: 'Activités',
        muscleGroups: 'Groupes musculaires',
        noBoards: 'Votre aventure commence ici.',
        noBoardsDescription: 'Créez votre premier board et commencez à suivre vos performances.',
        deleteTitle: 'Supprimer ce board ?',
        deleteWarning: 'Toutes les activités, tous les exercices et tout l’historique associés à ce board seront définitivement supprimés.',
        backToBoards: 'Retour aux boards',
        overview: 'Vue d’ensemble',
        noActivities: 'Aucune activité',
        noMuscleBoards: 'Aucun groupe musculaire',
        noActivitiesDescription: 'Votre historique et vos graphiques de performance apparaîtront ici.',
        noMuscleBoardsDescription: 'Vos groupes musculaires et vos exercices apparaîtront ici.',
        language: 'Langue',
        english: 'Anglais',
        french: 'Français',
        profileDescription: 'Gérez vos informations personnelles.',
        settingsDescription: 'Personnalisez votre expérience ConquerX.',
        comingSoon: 'Bientôt disponible',
        profileComingSoon: 'La gestion du profil sera disponible lorsque l’authentification sera connectée.',
        createdAt: 'Créé le',
        nameRequired: 'Veuillez entrer un nom de board.',
        storageError: 'Vos modifications n’ont pas pu être enregistrées localement.',
        typeLocked: 'Le type de board ne peut pas être modifié après sa création.',
        logoutTitle: 'Se déconnecter ?',
        logoutDescription: 'Vos boards enregistrés localement resteront disponibles dans ce navigateur.',
        close: 'Fermer',
        noDescription: 'Aucune description',
        totalBoards: 'Nombre de boards',
        boardDetails: 'Détails du board'
    }
}

function loadBoards(): Board[] {
    try {
        const storedBoards = localStorage.getItem(STORAGE_KEY)

        if (!storedBoards) return []

        const parsedBoards = JSON.parse(storedBoards)

        return Array.isArray(parsedBoards) ? parsedBoards : []
    } catch {
        return []
    }
}

function loadLanguage(): Language {
    try {
        return localStorage.getItem(LANGUAGE_KEY) === 'fr'
            ? 'fr'
            : 'en'
    } catch {
        return 'en'
    }
}

function DashBoard() {
    const navigate = useNavigate()

    const [language, setLanguage] = useState<Language>(loadLanguage)
    const [boards, setBoards] = useState<Board[]>(loadBoards)
    const [activePage, setActivePage] = useState<Page>('dashboard')

    const [selectedBoardId, setSelectedBoardId] =
        useState<string | null>(null)

    const [isBoardModalOpen, setIsBoardModalOpen] = useState(false)

    const [editingBoardId, setEditingBoardId] =
        useState<string | null>(null)

    const [boardToDelete, setBoardToDelete] =
        useState<Board | null>(null)

    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)

    const [boardForm, setBoardForm] =
        useState<BoardForm>(initialBoardForm)

    const [formError, setFormError] = useState('')
    const [storageError, setStorageError] = useState(false)

    const t = translations[language]

    const selectedBoard = boards.find(
        board => board.id === selectedBoardId
    )

    const hasOpenModal =
        isBoardModalOpen ||
        boardToDelete !== null ||
        isLogoutModalOpen

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(boards))
            setStorageError(false)
        } catch {
            setStorageError(true)
        }
    }, [boards])

    useEffect(() => {
        try {
            localStorage.setItem(LANGUAGE_KEY, language)
        } catch {
            setStorageError(true)
        }
    }, [language])

    useEffect(() => {
        if (!hasOpenModal) return

        const previousOverflow = document.body.style.overflow

        document.body.style.overflow = 'hidden'

        function handleEscape(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setIsBoardModalOpen(false)
                setBoardToDelete(null)
                setIsLogoutModalOpen(false)
            }
        }

        window.addEventListener('keydown', handleEscape)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleEscape)
        }
    }, [hasOpenModal])

    function changePage(page: Page) {
        setActivePage(page)
        setSelectedBoardId(null)
    }

    function changeLanguage(newLanguage: Language) {
        setLanguage(newLanguage)
    }

    function openBoard(boardId: string) {
        setSelectedBoardId(boardId)
        setActivePage('boards')
    }

    function openCreateBoardModal() {
        setEditingBoardId(null)
        setBoardForm({ ...initialBoardForm })
        setFormError('')
        setIsBoardModalOpen(true)
    }

    function openEditBoardModal(board: Board) {
        setEditingBoardId(board.id)

        setBoardForm({
            name: board.name,
            description: board.description,
            type: board.type,
            distanceUnit: board.distanceUnit ?? 'km'
        })

        setFormError('')
        setIsBoardModalOpen(true)
    }

    function closeBoardModal() {
        setIsBoardModalOpen(false)
        setEditingBoardId(null)
        setFormError('')
    }

    function changeBoardType(type: BoardType) {
        setBoardForm(previous => ({
            ...previous,
            type,
            distanceUnit: type === 'swimming' ? 'm' : 'km'
        }))
    }

    function handleBoardSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const name = boardForm.name.trim()
        const description = boardForm.description.trim()

        if (!name) {
            setFormError(t.nameRequired)
            return
        }

        const distanceUnit: DistanceUnit | null =
            boardForm.type === 'strength'
                ? null
                : boardForm.type === 'swimming'
                    ? 'm'
                    : boardForm.distanceUnit

        if (editingBoardId) {
            setBoards(previous =>
                previous.map(board =>
                    board.id === editingBoardId
                        ? {
                            ...board,
                            name,
                            description,
                            distanceUnit
                        }
                        : board
                )
            )
        } else {
            const newBoard: Board = {
                id: crypto.randomUUID(),
                name,
                description,
                type: boardForm.type,
                distanceUnit,
                createdAt: new Date().toISOString(),
                activities: [],
                muscleBoards: []
            }

            setBoards(previous => [...previous, newBoard])
        }

        closeBoardModal()
    }

    function deleteBoard() {
        if (!boardToDelete) return

        const boardId = boardToDelete.id

        setBoards(previous =>
            previous.filter(board => board.id !== boardId)
        )

        if (selectedBoardId === boardId) {
            setSelectedBoardId(null)
        }

        setBoardToDelete(null)
    }

    function logout() {
        setIsLogoutModalOpen(false)
        navigate('/login', { replace: true })
    }

    function formatDate(date: string) {
        return new Intl.DateTimeFormat(
            language === 'fr' ? 'fr-CA' : 'en-CA',
            {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            }
        ).format(new Date(date))
    }

    function renderBoardCard(board: Board) {
        const isStrength = board.type === 'strength'

        const itemCount = isStrength
            ? board.muscleBoards.length
            : board.activities.length

        return (
            <article
                className="db-board-card"
                key={board.id}
            >
                <div className="db-board-card-top">

                    <div className="db-board-icon">
                        <Icon name={board.type} size={30} />
                    </div>

                    <div className="db-board-actions">

                        <button
                            type="button"
                            className="db-icon-button"
                            title={t.editBoard}
                            aria-label={t.editBoard}
                            onClick={() => openEditBoardModal(board)}
                        >
                            <Icon name="edit" size={17} />
                        </button>

                        <button
                            type="button"
                            className="db-icon-button db-delete-button"
                            title={t.deleteBoard}
                            aria-label={t.deleteBoard}
                            onClick={() => setBoardToDelete(board)}
                        >
                            <Icon name="trash" size={17} />
                        </button>

                    </div>

                </div>

                <button
                    type="button"
                    className="db-board-open"
                    onClick={() => openBoard(board.id)}
                >
                    <span className="db-board-type">
                        {t[board.type]}
                    </span>

                    <h2>{board.name}</h2>

                    <p className="db-board-description">
                        {board.description || t.noDescription}
                    </p>

                    <div className="db-board-preview">

                        <div className="db-board-preview-icon">
                            <Icon
                                name={isStrength ? 'strength' : 'chart'}
                                size={34}
                            />
                        </div>

                        <div className="db-board-preview-line" />

                    </div>

                    <div className="db-board-footer">

                        <span>
                            {itemCount}{' '}
                            {isStrength
                                ? t.muscleGroups
                                : t.activities}
                        </span>

                        <div className="db-board-footer-right">

                            {board.distanceUnit && (
                                <span className="db-unit-badge">
                                    {board.distanceUnit}
                                </span>
                            )}

                            <Icon name="arrowRight" size={17} />

                        </div>

                    </div>

                </button>

            </article>
        )
    }

    function renderBoards() {
        return (
            <section className="db-boards-section">

                <div className="db-section-heading">

                    <div>
                        <span className="db-eyebrow">
                            YOUR PERFORMANCE SPACE
                        </span>

                        <h1>{t.myBoards}</h1>

                        <p>{t.dashboardSubtitle}</p>
                    </div>

                    <button
                        type="button"
                        className="db-primary-button"
                        onClick={openCreateBoardModal}
                    >
                        <Icon name="plus" size={20} />
                        {t.newBoard}
                    </button>

                </div>

                {boards.length === 0 && (
                    <div className="db-empty-state">

                        <div className="db-empty-icon">
                            <Icon name="boards" size={38} />
                        </div>

                        <h2>{t.noBoards}</h2>

                        <p>{t.noBoardsDescription}</p>

                        <button
                            type="button"
                            className="db-primary-button"
                            onClick={openCreateBoardModal}
                        >
                            <Icon name="plus" size={19} />
                            {t.createBoard}
                        </button>

                    </div>
                )}

                {boards.length > 0 && (
                    <div className="db-boards-grid">

                        {boards.map(renderBoardCard)}

                        <button
                            type="button"
                            className="db-create-card"
                            onClick={openCreateBoardModal}
                        >
                            <div className="db-create-card-icon">
                                <Icon name="plus" size={32} />
                            </div>

                            <span>{t.createBoard}</span>

                        </button>

                    </div>
                )}

            </section>
        )
    }

    function renderSelectedBoard(board: Board) {
        const isStrength = board.type === 'strength'

        return (
            <section className="db-board-details">

                <button
                    type="button"
                    className="db-back-button"
                    onClick={() => setSelectedBoardId(null)}
                >
                    <Icon name="arrowLeft" size={18} />
                    {t.backToBoards}
                </button>

                <div className="db-section-heading">

                    <div className="db-board-heading">

                        <div className="db-board-icon db-board-icon-large">
                            <Icon name={board.type} size={34} />
                        </div>

                        <div>
                            <span className="db-eyebrow">
                                {t[board.type]}
                            </span>

                            <h1>{board.name}</h1>

                            {board.description && (
                                <p>{board.description}</p>
                            )}
                        </div>

                    </div>

                    <div className="db-heading-actions">

                        <button
                            type="button"
                            className="db-secondary-button"
                            onClick={() => openEditBoardModal(board)}
                        >
                            <Icon name="edit" size={18} />
                            {t.editBoard}
                        </button>

                        <button
                            type="button"
                            className="db-danger-button"
                            onClick={() => setBoardToDelete(board)}
                        >
                            <Icon name="trash" size={18} />
                            {t.delete}
                        </button>

                    </div>

                </div>

                <div className="db-board-tabs">
                    <button
                        type="button"
                        className="db-board-tab active"
                    >
                        {t.overview}
                    </button>
                </div>

                <div className="db-board-information">

                    <div>
                        <span>{t.boardType}</span>
                        <strong>{t[board.type]}</strong>
                    </div>

                    {board.distanceUnit && (
                        <div>
                            <span>{t.distanceUnit}</span>
                            <strong>{board.distanceUnit}</strong>
                        </div>
                    )}

                    <div>
                        <span>{t.createdAt}</span>
                        <strong>{formatDate(board.createdAt)}</strong>
                    </div>

                </div>

                <div className="db-empty-state">

                    <div className="db-empty-icon">
                        <Icon
                            name={isStrength ? 'strength' : 'chart'}
                            size={40}
                        />
                    </div>

                    <h2>
                        {isStrength
                            ? t.noMuscleBoards
                            : t.noActivities}
                    </h2>

                    <p>
                        {isStrength
                            ? t.noMuscleBoardsDescription
                            : t.noActivitiesDescription}
                    </p>

                    <span className="db-coming-soon">
                        {t.comingSoon}
                    </span>

                </div>

            </section>
        )
    }

    function renderProfile() {
        return (
            <section className="db-profile-section">

                <div className="db-section-heading">
                    <div>
                        <h1>{t.profile}</h1>
                        <p>{t.profileDescription}</p>
                    </div>
                </div>

                <div className="db-empty-state">

                    <div className="db-empty-icon">
                        <Icon name="profile" size={40} />
                    </div>

                    <h2>{t.comingSoon}</h2>

                    <p>{t.profileComingSoon}</p>

                </div>

            </section>
        )
    }

    function renderSettings() {
        return (
            <section className="db-settings-section">

                <div className="db-section-heading">
                    <div>
                        <h1>{t.settings}</h1>
                        <p>{t.settingsDescription}</p>
                    </div>
                </div>

                <div className="db-settings-card">

                    <div className="db-settings-card-heading">

                        <div className="db-board-icon">
                            <Icon name="globe" size={25} />
                        </div>

                        <h2>{t.language}</h2>

                    </div>

                    <div className="db-language-options">

                        <button
                            type="button"
                            className={
                                language === 'en'
                                    ? 'db-language-option active'
                                    : 'db-language-option'
                            }
                            aria-pressed={language === 'en'}
                            onClick={() => changeLanguage('en')}
                        >
                            <span>EN</span>
                            {t.english}
                        </button>

                        <button
                            type="button"
                            className={
                                language === 'fr'
                                    ? 'db-language-option active'
                                    : 'db-language-option'
                            }
                            aria-pressed={language === 'fr'}
                            onClick={() => changeLanguage('fr')}
                        >
                            <span>FR</span>
                            {t.french}
                        </button>

                    </div>

                </div>

            </section>
        )
    }

    function renderBoardModal() {
        return (
            <div
                className="db-modal-overlay"
                onClick={closeBoardModal}
            >
                <div
                    className="db-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="db-board-modal-title"
                    onClick={event => event.stopPropagation()}
                >
                    <div className="db-modal-heading">

                        <h2 id="db-board-modal-title">
                            {editingBoardId
                                ? t.editBoard
                                : t.createBoard}
                        </h2>

                        <button
                            type="button"
                            className="db-icon-button"
                            aria-label={t.close}
                            onClick={closeBoardModal}
                        >
                            <Icon name="close" />
                        </button>

                    </div>

                    <form onSubmit={handleBoardSubmit}>

                        <div className="db-form-group">

                            <label htmlFor="boardName">
                                {t.boardName}
                            </label>

                            <input
                                id="boardName"
                                type="text"
                                placeholder={t.boardNamePlaceholder}
                                value={boardForm.name}
                                onChange={event =>
                                    setBoardForm(previous => ({
                                        ...previous,
                                        name: event.target.value
                                    }))
                                }
                                maxLength={60}
                                autoFocus
                                required
                            />

                        </div>

                        <div className="db-form-group">

                            <label>{t.boardType}</label>

                            <div className="db-type-grid">

                                {boardTypes.map(type => (
                                    <button
                                        type="button"
                                        key={type}
                                        className={
                                            boardForm.type === type
                                                ? 'db-type-option active'
                                                : 'db-type-option'
                                        }
                                        aria-pressed={boardForm.type === type}
                                        disabled={
                                            editingBoardId !== null &&
                                            boardForm.type !== type
                                        }
                                        onClick={() =>
                                            changeBoardType(type)
                                        }
                                    >
                                        <Icon name={type} size={29} />
                                        <span>{t[type]}</span>
                                    </button>
                                ))}

                            </div>

                            {editingBoardId && (
                                <span className="db-form-hint">
                                    {t.typeLocked}
                                </span>
                            )}

                        </div>

                        {boardForm.type !== 'strength' && (
                            <div className="db-form-group">

                                <label htmlFor="distanceUnit">
                                    {t.distanceUnit}
                                </label>

                                <select
                                    id="distanceUnit"
                                    value={boardForm.distanceUnit}
                                    disabled={boardForm.type === 'swimming'}
                                    onChange={event =>
                                        setBoardForm(previous => ({
                                            ...previous,
                                            distanceUnit:
                                                event.target.value as DistanceUnit
                                        }))
                                    }
                                >
                                    {boardForm.type === 'swimming' ? (
                                        <option value="m">
                                            {t.meters} (m)
                                        </option>
                                    ) : (
                                        <>
                                            <option value="km">
                                                {t.kilometers} (km)
                                            </option>

                                            <option value="mi">
                                                {t.miles} (mi)
                                            </option>
                                        </>
                                    )}
                                </select>

                            </div>
                        )}

                        <div className="db-form-group">

                            <label htmlFor="boardDescription">
                                {t.description}

                                <span className="db-optional">
                                    {t.optional}
                                </span>
                            </label>

                            <textarea
                                id="boardDescription"
                                placeholder={t.descriptionPlaceholder}
                                value={boardForm.description}
                                onChange={event =>
                                    setBoardForm(previous => ({
                                        ...previous,
                                        description: event.target.value
                                    }))
                                }
                                maxLength={200}
                                rows={3}
                            />

                            <span className="db-character-count">
                                {boardForm.description.length}/200
                            </span>

                        </div>

                        {formError && (
                            <p className="db-form-error" role="alert">
                                {formError}
                            </p>
                        )}

                        <div className="db-modal-footer">

                            <button
                                type="button"
                                className="db-secondary-button"
                                onClick={closeBoardModal}
                            >
                                {t.cancel}
                            </button>

                            <button
                                type="submit"
                                className="db-primary-button"
                            >
                                <Icon
                                    name={editingBoardId ? 'edit' : 'plus'}
                                    size={18}
                                />

                                {editingBoardId
                                    ? t.save
                                    : t.create}
                            </button>

                        </div>

                    </form>

                </div>
            </div>
        )
    }

    function renderDeleteModal() {
        if (!boardToDelete) return null

        return (
            <div
                className="db-modal-overlay"
                onClick={() => setBoardToDelete(null)}
            >
                <div
                    className="db-modal db-confirmation-modal"
                    role="alertdialog"
                    aria-modal="true"
                    aria-labelledby="db-delete-title"
                    aria-describedby="db-delete-description"
                    onClick={event => event.stopPropagation()}
                >
                    <div className="db-confirmation-icon db-danger-icon">
                        <Icon name="trash" size={30} />
                    </div>

                    <h2 id="db-delete-title">
                        {t.deleteTitle}
                    </h2>

                    <strong>{boardToDelete.name}</strong>

                    <p id="db-delete-description">
                        {t.deleteWarning}
                    </p>

                    <div className="db-modal-footer">

                        <button
                            type="button"
                            className="db-secondary-button"
                            autoFocus
                            onClick={() => setBoardToDelete(null)}
                        >
                            {t.cancel}
                        </button>

                        <button
                            type="button"
                            className="db-danger-button"
                            onClick={deleteBoard}
                        >
                            <Icon name="trash" size={18} />
                            {t.delete}
                        </button>

                    </div>

                </div>
            </div>
        )
    }

    function renderLogoutModal() {
        return (
            <div
                className="db-modal-overlay"
                onClick={() => setIsLogoutModalOpen(false)}
            >
                <div
                    className="db-modal db-confirmation-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="db-logout-title"
                    onClick={event => event.stopPropagation()}
                >
                    <div className="db-confirmation-icon">
                        <Icon name="logout" size={30} />
                    </div>

                    <h2 id="db-logout-title">
                        {t.logoutTitle}
                    </h2>

                    <p>{t.logoutDescription}</p>

                    <div className="db-modal-footer">

                        <button
                            type="button"
                            className="db-secondary-button"
                            autoFocus
                            onClick={() => setIsLogoutModalOpen(false)}
                        >
                            {t.cancel}
                        </button>

                        <button
                            type="button"
                            className="db-primary-button"
                            onClick={logout}
                        >
                            <Icon name="logout" size={18} />
                            {t.logout}
                        </button>

                    </div>

                </div>
            </div>
        )
    }

    return (
        <div className="db-app">

            <SideBar
                activePage={activePage}
                labels={t}
                onPageChange={changePage}
                onLogout={() => setIsLogoutModalOpen(true)}
            />

            <div className="db-workspace">

                <header className="db-topbar">

                    <div className="db-breadcrumb">

                        <button
                            type="button"
                            onClick={() =>
                                changePage(
                                    selectedBoard
                                        ? 'boards'
                                        : activePage
                                )
                            }
                        >
                            {t[activePage]}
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
                                aria-label={t.language}
                                value={language}
                                onChange={event =>
                                    changeLanguage(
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
                            aria-label={t.profile}
                            onClick={() => changePage('profile')}
                        >
                            <Icon name="profile" size={21} />
                        </button>

                    </div>

                </header>

                <main className="db-main">

                    {storageError && (
                        <p className="db-form-error" role="alert">
                            {t.storageError}
                        </p>
                    )}

                    {(activePage === 'dashboard' ||
                            activePage === 'boards') &&
                        (
                            selectedBoard
                                ? renderSelectedBoard(selectedBoard)
                                : renderBoards()
                        )}

                    {activePage === 'profile' && renderProfile()}

                    {activePage === 'settings' && renderSettings()}

                </main>

            </div>

            {isBoardModalOpen && renderBoardModal()}

            {boardToDelete && renderDeleteModal()}

            {isLogoutModalOpen && renderLogoutModal()}

        </div>
    )
}

export default DashBoard
