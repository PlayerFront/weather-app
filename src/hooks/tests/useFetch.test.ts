import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useFetch } from '../useFetch'
import { mockWeatherResponse } from '../../test/fixtures/weather'
import { CurrentWeatherSchema, type CurrentWeatherResponse } from '../../schemas/weatherSchemas';

describe('useFetch', () => {
    beforeEach(() => {
        vi.restoreAllMocks()
    })

    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('не делает запрос при url === null (idle)', () => {
        const fetchMock = vi.fn()
        vi.stubGlobal('fetch', fetchMock)

        const { result } = renderHook(() =>
            useFetch<CurrentWeatherResponse>(null)
        )

        expect(fetchMock).not.toHaveBeenCalled()
        expect(result.current).toEqual({ data: null, loading: false, error: null })
    })

    it('Делает запрос и возвращает данные loading - success', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn().mockResolvedValue({
                ok: true,
                json: () => Promise.resolve(mockWeatherResponse),
            })
        )

        const { result } = renderHook(() =>
            useFetch<CurrentWeatherResponse>('https://example.com/weather')
        )

        expect(result.current.loading).toBe(true)
        expect(result.current.data).toBeNull()

        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(result.current.data).toEqual(mockWeatherResponse)
        expect(result.current.error).toBeNull()
    })

    it('Возвращает error при HTTP ошибке !response.ok', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn().mockResolvedValue({
                ok: false,
                status: 404,
                statusText: 'Not found'
            })
        )

        const { result } = renderHook(() =>
            useFetch<CurrentWeatherResponse>('https://example.com/not-found')
        )

        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(result.current.data).toBeNull()
        expect(result.current.error).toBe('Error 404: Not found')
    })

    it('Валидириует ответ по схеме', async () => {
        const validData = {
            main: { temp: 15, feels_like: 14, temp_min: 13, temp_max: 17 },
            weather: [{ id: 800, main: 'clear', description: 'clear sky', icon: '01d' }],
            name: 'London',
            dt: 1730649600,
            sys: { country: 'GB', sunrise: 1730612400, sunset: 1730647200 },
            timezone: 0,
        }

        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(validData)
        }))

        const { result } = renderHook(() =>
            useFetch<CurrentWeatherResponse>('https://example.com/weather', CurrentWeatherSchema)
        )

        await waitFor(() => expect(result.current.loading).toBe(false))

        expect(result.current.data).toEqual(validData);
        expect(result.current.error).toBeNull();
    })

    it('Возвращает ошибку при невалидном ответе', async () => {
        const invalidData = {
            main: { temp: 'cold' },
            weather: [],
            name: 'London',
            dt: 1730649600,
        }

        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(invalidData)
        }))

        const { result } = renderHook(() =>
            useFetch<CurrentWeatherResponse>('https://example.com/weather', CurrentWeatherSchema)
        )

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.error).toBe('Invalid API response');
        expect(result.current.data).toBeNull();
    })

    it('Работает без схемы (обратная совместимость)', async () => {
        const anyData = { anything: 'goes' };

        vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(anyData),
        }));

        const { result } = renderHook(() =>
            useFetch<{ anything: string }>('https://example.com/anything')
        );

        await waitFor(() => expect(result.current.loading).toBe(false));

        expect(result.current.data).toEqual(anyData);
        expect(result.current.error).toBeNull();
    })
})