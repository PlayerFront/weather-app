import { describe, expect, it } from "vitest";
import { CurrentWeatherSchema, ForecastSchema } from "../weatherSchemas";

describe('CurrentWeatherSchema', () => {
    it('Валидирует корректный ответ', () => {
        const valid = {
            main: { temp: 15, feels_like: 14, temp_min: 13, temp_max: 17 },
            weather: [{ id: 800, main: 'clear', description: 'clear sky', icon: '01d' }],
            name: 'London',
            dt: 1730649600,
            sys: { country: 'GB', sunrise: 1730612400, sunset: 1730647200 },
            timezone: 0,
        }
        expect(CurrentWeatherSchema.safeParse(valid).success).toBe(true)
    })

    it('Отклоняет ответ с неверным типом temp', () => {
        const invalid = {
            main: { temp: 'cold', feels_like: 14, temp_min: 13, temp_max: 17 },
            weather: [{ id: 800, main: 'Clear', description: 'clear sky', icon: '01d' }],
            name: 'London',
            dt: 1730649600,
            timezone: 0,
        }
        expect(CurrentWeatherSchema.safeParse(invalid).success).toBe(false)
    })

    it('Принимает ответ без sys', () => {
        const valid = {
            main: { temp: 15, feels_like: 14, temp_min: 13, temp_max: 17 },
            weather: [{ id: 800, main: 'clear', description: 'clear sky', icon: '01d' }],
            name: 'London',
            dt: 1730649600,
            timezone: 0,
        }
        expect(CurrentWeatherSchema.safeParse(valid).success).toBe(true)
    })
})

describe('ForecastSchema', () => {
    it('Валидирует кооорректный ответ прогноза', () => {
        const valid = {
            list: [
                {
                    dt: 1730649600,
                    main: { temp: 15 },
                    weather: [{ main: 'Clear', icon: '01d', description: 'Clear sky'}],
                },
            ],
            city: { timezone: 0},
        }
        expect(ForecastSchema.safeParse(valid).success).toBe(true)
    })
})