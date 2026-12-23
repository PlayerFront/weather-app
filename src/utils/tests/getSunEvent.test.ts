import { describe, it, expect } from 'vitest'
import { getSunEvent } from '../getSunEvent'

describe('getSunEvent', () => {
    it('Показывает Sunset если сейчас день', () => {
        expect(getSunEvent(1000, 500, 1500)).toEqual({ label: 'Sunset', time: 1500 })
    })

    it('Показывает Sunrise если сейчас ночь или время после заката', () => {
        expect(getSunEvent(100, 500, 1500)).toEqual({ label: 'Sunrise', time: 500 })
    })

    it('показывает Sunset, если сейчас после заката, но день не прошёл', () => {
        expect(getSunEvent(2000, 500, 1500)).toEqual({ label: 'Sunset', time: 1500 });
    });
})