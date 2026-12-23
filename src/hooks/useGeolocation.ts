import { useState, useEffect, useCallback } from "react";

interface Coords {
    lat: number
    lon: number
}

interface UseGeolocationResult {
    coords: Coords | null
    loading: boolean
    error: string | null
    requestLocation: () => void
}

export function useGeolocation(): UseGeolocationResult {
    const [coords, setCoords] = useState<Coords | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const requestLocation = useCallback(() => {
        if (!('geolocation' in navigator)) {
            setError('Geolocation is not supported')
            return
        }

        setLoading(true)
        setError(null)

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const lat = position.coords.latitude
                const lon = position.coords.longitude
                if (Number.isFinite(lat) && Number.isFinite(lon)) {
                    setCoords({ lat, lon })
                } else {
                    setError('Invalid coordinates')
                }
                setLoading(false)
            },
            (err) => {
                const messages: Record<number, string> = {
                    1: 'Location access denied',
                    2: 'Location unavailable',
                    3: 'Location request timed out',
                }
                setError(messages[err.code] ?? 'Unknown geolocation error')
                setLoading(false)
            }
        )
    }, [])

    useEffect(() => {
        if (!('geolocation' in navigator)) return
        navigator.permissions
            ?.query({ name: 'geolocation' })
            .then((permissionStatus: PermissionStatus) => {
                if (permissionStatus.state === 'granted') {
                    requestLocation()
                } else if (permissionStatus.state === 'prompt') {
                    requestLocation()
                }
            })
            .catch(() => {
                requestLocation()
            })
    }, [requestLocation])

    return { coords, loading, error, requestLocation }
}