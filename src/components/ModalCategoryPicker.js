
import React from 'react';
import { 
  Modal, 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image 
} from 'react-native';

const ModalCategoryPicker = ({ 
  visible, 
  onClose, 
  onSelectCategory, 
  currentCategory = null 
}) => {
  const categories = [
    { id: '1', title: 'Dreams', icon: require('../../assets/elements/dreams.png') },
    { id: '2', title: 'Ideas', icon: require('../../assets/elements/ideas.png') },
    { id: '3', title: 'Tasks', icon: require('../../assets/elements/tasks.png') },
  ];
  const availableCategories = currentCategory 
    ? categories.filter(cat => cat.title !== currentCategory)
    : categories; 

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.header}>
            <Text style={styles.title}>
              Select a section
            </Text>
            <TouchableOpacity 
            style={styles.closeIcon}
            onPress={onClose}>
              <Image 
                source={require('../../assets/elements/close.png')} 
              />
            </TouchableOpacity>
          </View>

          <View style={styles.buttonsContainer}>
            {availableCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryButton}
                onPress={() => {
                  onSelectCategory(category.title);
                  onClose();
                }}
              >
                 <Image 
                  source={category.icon}
                />
                <Text style={styles.buttonText}>{category.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    minHeight: 230,
    minWidth: 220,
    width: '60%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderRadius: 15,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FB8500',
  },
  closeIcon: {
    position: 'absolute',
    right: -5,
    top: -5,
  },
  buttonsContainer: {
    alignItems: 'center',
  },
  categoryButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: '#FF6200', 
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 30,
    marginVertical: 8,
    width: '70%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ModalCategoryPicker;