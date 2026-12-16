import { useState, useEffect, useCallback } from 'react'
import * as Location from 'expo-location'

export type PermissionState = 'loading' | 'undetermined' | 'granted' | 'denied'

export function useLocationPermission() {
    const [status, setStatus] = useState<PermissionState>('loading')

    const checkPermission = useCallback(async () => {
        try {
            const permission = await Location.getForegroundPermissionsAsync()
            if (permission.canAskAgain === false && permission.status !== 'granted') {
                setStatus('denied')
                return
            }
            if (permission.status === 'granted') {
                setStatus('granted')
            } else if (permission.status === 'denied') {
                setStatus('denied')
            } else {
                setStatus('undetermined')
            }
        } catch {
            setStatus('denied')
        }
    }, [])

    const requestPermission = useCallback(async (): Promise<boolean> => {
        try {
            setStatus('loading')
            const permission = await Location.requestForegroundPermissionsAsync()
            const granted = permission.status === 'granted'
            setStatus(granted ? 'granted' : 'denied')
            return granted
        } catch {
            setStatus('denied')
            return false
        }
    }, [])

    useEffect(() => {
        checkPermission()
    }, [checkPermission])

    return {
        status,
        requestPermission,
        recheckPermission: checkPermission,
    }
}
