export type BoardType =
    | 'running'
    | 'strength'
    | 'cycling'
    | 'swimming'
    | 'hiking'

export type IconName =
    | BoardType
    | 'home'
    | 'boards'
    | 'profile'
    | 'settings'
    | 'logout'
    | 'plus'
    | 'edit'
    | 'trash'
    | 'close'
    | 'arrowLeft'
    | 'arrowRight'
    | 'globe'
    | 'chart'

export default function Icon({
                  name,
                  size = 22
              }: {
    name: IconName
    size?: number
}) {
    const paths: Record<IconName, React.ReactNode> = {
        home: (
            <>
                <path d="m3 10 9-7 9 7" />
                <path d="M5 9v12h14V9" />
                <path d="M9 21v-8h6v8" />
            </>
        ),
        boards: (
            <>
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
            </>
        ),
        profile: (
            <>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </>
        ),
        settings: (
            <>
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                <path d="m5 5 2 2m10 10 2 2M5 19l2-2M17 7l2-2" />
                <circle cx="12" cy="12" r="7" />
            </>
        ),
        logout: (
            <>
                <path d="M10 3H4v18h6" />
                <path d="M9 12h12" />
                <path d="m17 8 4 4-4 4" />
            </>
        ),
        plus: (
            <>
                <path d="M12 5v14" />
                <path d="M5 12h14" />
            </>
        ),
        edit: (
            <>
                <path d="m15 4 5 5" />
                <path d="M4 20l5-1L21 7l-5-5L4 14z" />
            </>
        ),
        trash: (
            <>
                <path d="M3 6h18M9 6V3h6v3" />
                <path d="m5 6 1 15h12l1-15" />
                <path d="M10 10v7M14 10v7" />
            </>
        ),
        close: (
            <>
                <path d="m6 6 12 12M18 6 6 18" />
            </>
        ),
        arrowLeft: (
            <>
                <path d="M20 12H4" />
                <path d="m11 5-7 7 7 7" />
            </>
        ),
        arrowRight: (
            <>
                <path d="M4 12h16" />
                <path d="m13 5 7 7-7 7" />
            </>
        ),
        globe: (
            <>
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3 12h18" />
            </>
        ),
        chart: (
            <>
                <path d="M3 3v18h18" />
                <path d="m6 15 5-5 4 3 6-7" />
            </>
        ),
        running: (
            <>
                <circle cx="15" cy="4" r="2" />
                <path d="m12 7-4 5 5 3-3 6" />
                <path d="m12 7 4 4 5-1" />
                <path d="m8 12-3 5H2" />
                <path d="m12 7-6 1-3 4" />
                <path d="m13 15 5 3 3 3" />
            </>
        ),
        strength: (
            <>
                <path d="M2 10v4M5 7v10M8 5v14" />
                <path d="M8 12h8" />
                <path d="M16 5v14M19 7v10M22 10v4" />
            </>
        ),
        cycling: (
            <>
                <circle cx="5" cy="17" r="4" />
                <circle cx="19" cy="17" r="4" />
                <circle cx="16" cy="4" r="2" />
                <path d="m5 17 5-8 5 8H5" />
                <path d="m15 17-3-10h4l3 10" />
                <path d="M7 9h5" />
            </>
        ),
        swimming: (
            <>
                <circle cx="17" cy="5" r="2" />
                <path d="m3 11 5-4 5 4 5-1" />
                <path d="m10 9 4 6" />
                <path d="M2 16q2.5-3 5 0t5 0 5 0 5 0" />
                <path d="M2 21q2.5-3 5 0t5 0 5 0 5 0" />
            </>
        ),
        hiking: (
            <>
                <path d="m2 20 8-14 8 14z" />
                <path d="m14 13 3-6 5 13h-4" />
                <path d="m7 11 3 3 3-3" />
            </>
        )
    }

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[name]}
        </svg>
    )
}
