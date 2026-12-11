import type { ForecastResponse } from "../../types/forecast"
// import { interpolateHourly } from "../../utils/interpolateHourly"
import { formatHour } from "../../utils/formatters"
import { WeatherIcon } from "../WeatherIcon/WeatherIcon"
import './WeatherHourly.css'

interface WeatherHourlyProps {
    data: ForecastResponse
}
export function WeatherHourly({ data }: WeatherHourlyProps) {

    const hours = data.list.slice(0, 10)
    const timezone = data.city.timezone

    const topRow = hours.slice(0, 5)
    const bottomRow = hours.slice(5, 10)

    const renderRow = (rowItems: typeof hours) => (
        <div className="weather-hourly__row">
            {rowItems.map((item) => {

        return (
          <div key={item.dt} className="weather-hourly__item">
            <span className="weather-hourly__time">
              {formatHour(item.dt, timezone)}
            </span>
            <div className="weather-hourly__container">
              <WeatherIcon main={item.weather[0].main} className="weather-hourly__icon" />
              <span className="weather-hourly__temp">
                {Math.round(item.main.temp)}°
              </span>
            </div>
          </div>
        );
      })}
        </div>
    )

    return (
        <div className="weather-hourly">
            {renderRow(topRow)}
            <hr className="weather-hourly__divider" />
            {renderRow(bottomRow)}
        </div>
    );
}
