import { Pressable, StyleSheet, Text } from "react-native"

interface Props {
  label: string;
  position: 'left' | 'right';
  onPress?: () => void;
  onLongPress?: () => void;
}

export const FAB = ({
  label,
  position = "right",
  onPress,
  onLongPress
}: Props) => {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.floatingButton,
        position ==='right' ? styles.positionRight : styles.positionLeft,
        pressed ? { opacity: 0.7 } : { opacity: 1 }
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text style={{color: 'white', fontSize: 16}}>
        {label}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: 40,
    backgroundColor: '#65558f',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    elevation: 3,
    shadowRadius: 4
  },
  positionRight: {
    right: 20,
  },
  positionLeft: {
    left: 20,
  }
})
