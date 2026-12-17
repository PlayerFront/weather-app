import { describe, it, expect, beforeEach, vi } from "vitest";
import { buildForecastUrl } from "../buildForecastUrl";

describe('buildForecastUrl', () => {
    beforeEach(() => {
        vi.stubEnv('VITE_OPENWEATHER_API_KEY', 'test_key')
    })

    it('Возвращается null при query === null', () => {
        expect(buildForecastUrl(null)).toBeNull()
    })

    it('Строит URL по городу и содержит cnt=10', () => {
        const url = buildForecastUrl({ city: 'London'})
        expect(url).toContain('q=London')
        expect(url).toContain('cnt=10')
    })

    it('Строит URL по координатам', () => {
        const url = buildForecastUrl({ lat: 55.75, lon: 37.62 })
        expect(url).toContain('lat=55.75')
        expect(url).toContain('lon=37.62')
    })
})