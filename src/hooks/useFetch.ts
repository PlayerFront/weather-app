import { useState, useEffect } from "react"
import type { ZodType } from 'zod';


interface UseFetchResult<T> {
    data: T | null
    loading: boolean
    error: string | null
}

export function useFetch<T>(
    url: string | null,
    schema?: ZodType<T>
): UseFetchResult<T> {
    const [data, setData] = useState<T | null>(null)
    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (url === null) {
            queueMicrotask(() => {
                setData(null)
                setLoading(false)
                setError(null)
            })
            return
        }

        const controller = new AbortController()

        async function fetchData() {
            setLoading(true)
            setError(null)
            
            try {
                const response = await fetch(url!, { 
                    signal: AbortSignal.timeout(10000)
                })



                if (!response.ok) {
                    throw new Error(`Error ${response.status}: ${response.statusText}`)
                }

                const json: T = await response.json()
                if (schema) {
                    const parsed = schema.safeParse(json)
                    if (!parsed.success) {
                        throw new Error ('Invalid API response')
                    }
                    setData(parsed.data)
                } else {
                    setData(json)
                }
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

    }, [url, schema])

    return { data, loading, error }
}