import { useState, useCallback } from 'react'
import * as Location from 'expo-location'
import { Coordinates } from '../types/map'

export function useCurrentLocation() {
    const [coords, setCoords] = useState<Coordinates | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const fetchLocation = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const location = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.Balanced,
            })
            setCoords({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            })
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Не вдалося отримати геолокацію')
        } finally {
            setLoading(false)
        }
    }, [])

    return {
        coords,
        loading,
        error,
        fetchLocation,
    }
}
