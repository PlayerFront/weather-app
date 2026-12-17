import { useEffect, useState } from "react"

export interface CityResult {
    name: string
    country: string
    state?: string
    lat: number
    lon: number
}

interface UseCitySearchResult {
    cities: CityResult[]
    loading: boolean
    error: string | null
}

export function useCitySearch(query: string): UseCitySearchResult {
    const [cities, setCities] = useState<CityResult[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (query.length < 2) {
            return
        }

        const controller = new AbortController()

        async function fetchData() {
            setLoading(true)
            setError(null)

            try {
                const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY

                const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`

                const response = await fetch(url, { signal: controller.signal })

                if (!response.ok) {
                    throw new Error(`Error ${response.status}`)
                }
                const data = await response.json()
                setCities(data)
            } catch (err) {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return
                }
                setError(err instanceof Error ? err.message : 'Unknown error')
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        fetchData()

        return () => {
            controller.abort()
        }
    }, [query])

    return { cities: query.length < 2 ? [] : cities, loading, error }
}