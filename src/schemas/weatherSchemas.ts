import { z } from 'zod';

export const CurrentWeatherSchema = z.object({
    main: z.object({
        temp: z.number(),
        feels_like: z.number(),
        temp_min: z.number(),
        temp_max: z.number(),
    }),
    weather: z.array(
        z.object({
            id: z.number(),
            main: z.string(),
            description: z.string(),
            icon: z.string(),
        })
    ),
    name: z.string(),
    dt: z.number(),
    sys: z.object({
        country: z.string().optional(),
        sunrise: z.number().optional(),
        sunset: z.number().optional(),
    }).optional(),
    timezone: z.number(),
});

export const ForecastSchema = z.object({
    list: z.array(
        z.object({
            dt: z.number(),
            main: z.object({
                temp: z.number()
            }),
            weather: z.array(
                z.object({
                    main: z.string(),
                    icon: z.string(),
                    description: z.string(),
                })
            )
        })
    ),

    city: z.object({
        timezone: z.number()
    })
})

export type CurrentWeatherResponse = z.infer<typeof CurrentWeatherSchema>;
export type ForecastResponse = z.infer<typeof ForecastSchema>;