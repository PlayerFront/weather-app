import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useGeolocation } from '../useGeolocation'

describe('useGeolocation', () => {
    beforeEach(() => {
        vi.stubGlobal('navigator', {
            ...navigator,
            geolocation: { getCurrentPosition: vi.fn() },
            permissions: {
                query: vi.fn().mockResolvedValue({ state: 'denied' }),
            },
        });
    })

    afterEach(() => {
        vi.unstubAllGlobals()
    })

    it('Возвращает координаты при успехе', () => {
        const getCurrentPosition = vi.fn((success) => {
            success({ coords: { latitude: 55.75, longitude: 37.62 } })
        })

        vi.stubGlobal('navigator', {
            ...navigator,
            geolocation: { getCurrentPosition },
        })

        const { result } = renderHook(() => useGeolocation())

        act(() => {
            result.current.requestLocation()
        })

        expect(result.current.coords).toEqual({ lat: 55.75, lon: 37.62 })
        expect(result.current.error).toBeNull()
        expect(result.current.loading).toBe(false)
    })

    it('Возвращает ошибку при отказе code 1', () => {
        const getCurrentPosition = vi.fn((_success, error) => {
            error({ code: 1 })
        })

        vi.stubGlobal('navigator', {
            ...navigator,
            geolocation: { getCurrentPosition },
        })

        const { result } = renderHook(() => useGeolocation())

        act(() => {
            result.current.requestLocation()
        })

        expect(result.current.error).toBe('Location access denied')
        expect(result.current.coords).toBeNull()
        expect(result.current.loading).toBe(false)
    })

    it('Возвращает ошибку при таймауте code 3', () => {
        const getCurrentPosition = vi.fn((_success, error) => {
            error({ code: 3 })
        })

        vi.stubGlobal('navigator', {
            ...navigator,
            geolocation: { getCurrentPosition },
        })

        const { result } = renderHook(() => useGeolocation())

        act(() => {
            result.current.requestLocation()
        })

        expect(result.current.error).toBe('Location request timed out')
    })

    it('Возвращает ошибку при невалидных координатах', () => {
        const getCurrentPosition = vi.fn((success) => {
            success({ coords: { latitude: NaN, longitude: 37.62 } })
        })

        vi.stubGlobal('navigator', {
            ...navigator,
            geolocation: { getCurrentPosition },
        })

        const { result } = renderHook(() => useGeolocation())

        act(() => {
            result.current.requestLocation()
        })

        expect(result.current.error).toBe('Invalid coordinates')
        expect(result.current.coords).toBeNull()
    })
})