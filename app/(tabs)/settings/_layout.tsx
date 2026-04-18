import { Stack } from 'expo-router'
import React from 'react'

const SettingsLayout = () => {
    return (
        <Stack>
            <Stack.Screen
                name='index'
                options={{
                    headerTitle: 'Settings'
                }}
            />
        </Stack>
    )
}

export default SettingsLayout