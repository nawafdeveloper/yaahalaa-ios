import { Stack } from 'expo-router'
import React from 'react'

const ArchiveLayout = () => {
    return (
        <Stack>
            <Stack.Screen
                name='index'
                options={{
                    headerTitle: 'Archive'
                }}
            />
        </Stack>
    )
}

export default ArchiveLayout