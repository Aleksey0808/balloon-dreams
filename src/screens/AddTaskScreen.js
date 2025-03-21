import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
  ImageBackground,
  Modal,
  TextInput,
  Animated,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import ModalCategoryPicker from '../components/ModalCategoryPicker';
import { TaskContext } from '../context/TaskProvider'; 

const { width, height } = Dimensions.get('window');

const AddTaskScreen = ({ navigation }) => {
  const fonts = useFont();
  const { addTask } = useContext(TaskContext); 
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [pendingTask, setPendingTask] = useState(null);

  const handleSave = () => {
    if (title.trim()) {
      setPendingTask({
        title,
        description,
        date: new Date().toISOString().split('T')[0],
      });
      setModalVisible(true); 
    }
  };

  const handleSelectCategory = (category) => {
    if (pendingTask) {
      addTask({
        ...pendingTask,
        status: category.toLowerCase(), 
      });
      navigation.goBack();
    }
  };

  return (
    <ImageBackground 
      source={require('../../assets/bg.png')}
      style={{ flex: 1, alignItems: 'center', backgroundColor: '#13caf4' }}
    >
   
      <SafeAreaView style={styles.container}>
        <Header 
        title={'Create a note'} 
        icon={'create'}
        onPress={handleSave} 
      />
        <TextInput
          style={styles.titleInput}
          placeholder="Title"
          placeholderTextColor="rgba(255, 255, 255, 0.7)"
          value={title}
          onChangeText={setTitle}
          maxLength={50}
        />
        <View style={styles.descriptionContainer}>
          <TextInput
            style={styles.descriptionInput}
            placeholder="Write your thoughts down"
            placeholderTextColor="rgba(255, 255, 255, 0.7)"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />
          <Image 
            source={require('../../assets/elements/description.png')}
            style={styles.descriptionIcon}
          />
        </View>
      </SafeAreaView>
      <ModalCategoryPicker
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelectCategory={handleSelectCategory}
      />
    </ImageBackground>
  );
};

const styles = StyleSheet.create({  
  container: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  titleInput: {
    width: '100%',
    height: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 15,
    color: '#fff',
    fontSize: 16,
    marginTop: 20,
  },
  descriptionContainer: {
    width: '100%',
    flex: 1,
    marginTop: 20,
    marginBottom: 20,
    position: 'relative', 
  },
  descriptionInput: {
    width: '100%',
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingTop: 15,
    color: '#fff',
    fontSize: 16,
    marginTop: 20,
    marginBottom: 20,
  },
  modalContent: {
    backgroundColor: '#FFF3E0',
    borderRadius: 15,
    padding: 20,
    width: '90%',
    elevation: 5,
    borderWidth: 2,
    borderColor: '#D2B48C',
  },
  modalTitle: {
    fontSize: 20,
    color: '#2E7D32',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: '#B2DFDB',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  descriptionIcon: {
    position: 'absolute',
    right: 10, 
    top: 30,  
  },
});

export default AddTaskScreen;