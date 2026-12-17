import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, vi, it } from "vitest";
import { useCitySearch } from '../useCitySearch';

describe('useCitySearch', () => {
    beforeEach(() => {
        vi.restoreAllMocks()
        vi.stubEnv('VITE_OPENWEATHER_API_KEY', 'test_key')
    })

    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('Не делает запрос при пустом query', () => {
        const fetchMock = vi.fn()
        vi.stubGlobal('fetch', fetchMock)

        const { result } = renderHook(() => useCitySearch(''))

        expect(fetchMock).not.toHaveBeenCalled()
        expect(result.current.cities).toEqual([])
        expect(result.current.loading).toBe(false)
        expect(result.current.error).toBeNull()
    })

    it('Не делает запрос если query.length < 2', () => {
        const fetchMock = vi.fn()
        vi.stubGlobal('fetch', fetchMock)

        const { result } = renderHook(() => useCitySearch('M'))

        expect(fetchMock).not.toHaveBeenCalled()
        expect(result.current.cities).toEqual([])
    })

    it('Успешный запрос если  query.length >= 2', async () => {
        const mockCities = [
            { name: 'Moscow', country: 'RU', lat: 55.75, lon: 37.62 },
        ];
        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(mockCities),
        });
        vi.stubGlobal('fetch', fetchMock);

        const { result } = renderHook(() => useCitySearch('Mo'))

        await waitFor(() => {
            expect(result.current.cities).toEqual(mockCities)
        })

        expect(fetchMock).toHaveBeenCalledWith(
            expect.stringContaining('q=Mo'),
            expect.any(Object)
        )

        expect(result.current.error).toBeNull()
        expect(result.current.loading).toBe(false)
    })

    it('Возвращает error при ошибке сети', async () => {
        vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network error')));

        const { result } = renderHook(() =>
            useCitySearch('Mo')
        )

        await waitFor(() => expect(result.current.error).toBe('Network error'))

        expect(result.current.loading).toBe(false)
    })

})