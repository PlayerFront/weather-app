import type { ForecastListItem } from "../types/forecast";

export interface HourlyItem {
    dt: number
    temp: number
    main: string
    icon: string
    description: string
}

export function interpolateHourly(list: ForecastListItem[], count: number = 10): HourlyItem[] {
    const result: HourlyItem[] = []

    const source = list.slice(0, 5)
    const startDt = source[0].dt

    let globalIndex = 0

    for (let i = 0; i < source.length - 1; i++) {
        const current = source[i]
        const next = source[i + 1]

        for (let h = 0; h < 3; h++) {

            if (i > 0 && h === 0) continue
            if (result.length >= count) break

            const ratio = h / 3
            const temp = current.main.temp + (next.main.temp - current.main.temp) * ratio
            const dt = startDt + globalIndex * 3600

            result.push({
                dt,
                temp,
                main: current.weather[0].main,
                icon: current.weather[0].icon,
                description: current.weather[0].description,
            });

            globalIndex++
        }
    }

        
        while (result.length < count && result.length > 0) {
            const last = result[result.length - 1];
            result.push({
                dt: last.dt + 3600,
                temp: last.temp,
                main: last.main,
                icon: last.icon,
                description: last.description,
            });
        }
    return result.slice(0, count)
}