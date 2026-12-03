export interface ForecastListItem {
    dt: number
    main: {
        temp: number
        feels_like: number
        temp_min: number
        temp_max: number
    }
    weather: Array<{
        id: number
        main: string
        description: string
        icon: string
    }>
    dt_txt: string
}

export interface ForecastResponse {
    cod: string
    message: number
    cnt: number
    list: ForecastListItem[]
    city: {
        name: string
        country: string
        timezone: number
    }
}