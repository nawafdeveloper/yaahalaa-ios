import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Swipeable from 'react-native-gesture-handler/Swipeable';

interface SwipeAction {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
  onPress: () => void;
}

interface SwipeableRowProps {
  children: React.ReactNode;
  actions?: SwipeAction[];
}

const ACTION_WIDTH = 75;

const RightActions: React.FC<{
  progress: Animated.AnimatedInterpolation<number>;
  dragX: Animated.AnimatedInterpolation<number>;
  actions: SwipeAction[];
}> = ({ progress, actions }) => {
  return (
    <View style={styles.rightActionsContainer}>
      {actions.map((action, index) => {
        // Stagger: each button starts further right and slides in sequentially
        const inputRange = [0, 1];
        const translateX = progress.interpolate({
          inputRange,
          outputRange: [ACTION_WIDTH * (actions.length - index), 0],
          extrapolate: 'clamp',
        });

        return (
          <Animated.View
            key={index}
            style={[
              styles.actionButton,
              {
                backgroundColor: action.color,
                transform: [{ translateX }],
              },
            ]}
          >
            <TouchableOpacity
              onPress={action.onPress}
              style={styles.actionTouchable}
              activeOpacity={0.6}
            >
              <Ionicons name={action.icon} size={22} color="#FFFFFF" />
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          </Animated.View>
        );
      })}
    </View>
  );
};

const SwipeableRow: React.FC<SwipeableRowProps> = ({ children, actions = [] }) => {
  const swipeableRef = React.useRef<Swipeable>(null);

  const close = () => {
    swipeableRef.current?.close();
  };

  const actionsWithClose = actions.map((action) => ({
    ...action,
    onPress: () => {
      action.onPress();
      close();
    },
  }));

  return (
    <Swipeable
      ref={swipeableRef}
      friction={2}
      leftThreshold={30}
      rightThreshold={40}
      renderRightActions={(progress, dragX) => (
        <RightActions
          progress={progress}
          dragX={dragX}
          actions={actionsWithClose}
        />
      )}
    >
      {children}
    </Swipeable>
  );
};

const styles = StyleSheet.create({
  rightActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'stretch',
  },
  actionButton: {
    width: ACTION_WIDTH,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionTouchable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  actionLabel: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
});

export default SwipeableRow;
