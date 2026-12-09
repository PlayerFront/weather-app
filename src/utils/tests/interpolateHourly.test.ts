import { describe, it, expect } from "vitest";
import { interpolateHourly } from "../interpolateHourly";
import type { ForecastListItem } from "../../types/forecast";

const mockList: ForecastListItem[] = [
    { dt: 1000000, main: { temp: 10, feels_like: 8, temp_min: 9, temp_max: 11 }, weather: [{ main: 'Clouds', description: 'cloudy', icon: '01d', id: 1 }], dt_txt: '' },
    { dt: 1000000 + 10800, main: { temp: 16, feels_like: 14, temp_min: 15, temp_max: 17 }, weather: [{ main: 'Clear', description: 'sunny', icon: '01d', id: 2 }], dt_txt: '' },
    { dt: 1000000 + 21600, main: { temp: 12, feels_like: 10, temp_min: 11, temp_max: 13 }, weather: [{ main: 'Rain', description: 'rainy', icon: '01d', id: 3 }], dt_txt: '' },
    { dt: 1000000 + 32400, main: { temp: 8, feels_like: 6, temp_min: 7, temp_max: 9 }, weather: [{ main: 'Snow', description: 'snowy', icon: '01d', id: 4 }], dt_txt: '' },
]

describe('interpolateHourly', () => {
    it('Возвращается ровно 10 слотов', () => {
        const result = interpolateHourly(mockList, 10)
        expect(result).toHaveLength(10)
    })

    it('Каждый слот содержит main', () => {
        const result = interpolateHourly(mockList, 10)
        result.forEach(item => {
            expect(item).toHaveProperty('main')
            expect(typeof item.main).toBe('string')
        })
    })

    it('Время между слотами 3600 сек = 1 час', () => {
        const result = interpolateHourly(mockList, 10)
        for(let i = 1; i < result.length; i++) {
            expect(result[i].dt - result[i - 1].dt).toBe(3600)
        }
    })

    it('Температура интерполируется между 10 и 16', () => {
        const result = interpolateHourly(mockList, 10)
        expect(result[0].temp).toBe(10)
        expect(result[1].temp).toBe(12)
        expect(result[2].temp).toBe(14)
    })
})