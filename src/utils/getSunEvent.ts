interface SunEvent {
    label: 'Sunrise' | 'Sunset'
    time: number
}

export function getSunEvent(
    currentTime: number,
    sunrise: number,
    sunset: number
): SunEvent {
    if (currentTime < sunrise) {
        return { label: 'Sunrise', time: sunrise };
    }
    return { label: 'Sunset', time: sunset };
    // if ( currentTime >=  sunrise && currentTime < sunset) {
    //     return { label: 'Sunset', time: sunset}
    // }

    // return { label: 'Sunrise', time: sunrise}
}