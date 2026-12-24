export function formatDate(timestamp: number): string {
    const date = new Date(timestamp * 1000)
    const day = date.getDate().toString().padStart(2, '0')
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = months[date.getMonth()]
    const year = date.getFullYear()
    return `${day} ${month} ${year}`
}

export function formatTime(timestamp: number, timezoneOffset: number = 0): string {
    const date = new Date((timestamp + timezoneOffset) * 1000)
    const hours = date.getUTCHours().toString().padStart(2, '0')
    const minutes = date.getUTCMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
}

export function formatCountry(code: string | undefined): string {
    if (!code) return ''
    try {
        const regionNames = new Intl.DisplayNames(['en'], { type: 'region'})
        return regionNames.of(code.toUpperCase()) ?? code
    } catch {
        return code
    }
}

export function formatHour(timestamp: number, timezoneOffset: number): string {
  const date = new Date((timestamp + timezoneOffset) * 1000);

  const hours = date.getUTCHours();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const hour12 = hours % 12 || 12;
  
  return `${hour12} ${ampm}`;
}
// export function formatHour(timestamp: number, index: number): string {
//     if (index === 0) return 'Now'

//     const date = new Date(timestamp * 1000)
//     const hours = date.getHours()
//     const ampm = hours >= 12 ? 'PM' : 'AM'
//     const hour12 = hours % 12 || 12
//     return `${hour12} ${ampm}`
// }