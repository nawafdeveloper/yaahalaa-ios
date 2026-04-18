import { Stack } from 'expo-router';
import React from 'react';
import { Button, useColorScheme } from 'react-native';

const ChatsLayout = () => {
    const colorScheme = useColorScheme();

    return (
        <Stack>
            <Stack.Screen
                name='index'
                options={{
                    headerTitle: 'Chats',
                    headerLargeTitleEnabled: true,
                    headerSearchBarOptions: {
                        placeholder: 'Search for chats...',
                        allowToolbarIntegration: false
                    },
                    headerRight: () => (
                        <Button
                            title='Edit'
                            color={colorScheme === 'dark' ? '#ffffff' : '#000000'}
                        />
                    )
                }}
            />
        </Stack>
    )
}

export default ChatsLayout