import { renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { useDebounce } from "../useDebounce"
import { act } from "react"

describe('useDebounce', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('Возвращает значение сразу при первом рендере', () => {
        const { result } = renderHook(() => useDebounce('Moscow', 300))
        expect(result.current).toBe('Moscow')
    })

    it('Обновляет значение только после задержки', () => {
        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 300),
            { initialProps: { value: 'M' } }
        )

        rerender({ value: 'Mo' })

        expect(result.current).toBe('M')

        act(() => {
            vi.advanceTimersByTime(300)
        })

        expect(result.current).toBe('Mo')
    })

    it('Сбрасывает таймер при быстром изменении', () => {
        const { result, rerender } = renderHook(
            ({ value }) => useDebounce(value, 300),
            { initialProps: { value: 'M' } }
        )

        rerender({ value: 'Mo' })
        act(() => { vi.advanceTimersByTime(100)})

        rerender({ value: 'Mos'})
        act(() => { vi.advanceTimersByTime(100)})

        expect(result.current).toBe('M')

        act(() => { vi.advanceTimersByTime(200)})
        expect(result.current).toBe('Mos')
    })
})