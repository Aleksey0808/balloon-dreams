import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  TextInput,
  Image,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TaskContext } from '../context/TaskProvider'; 
import Header from '../components/Header';

const { width, height } = Dimensions.get('window');

const DetailedTaskScreen = ({ navigation, route }) => {
  const { tasks, toggleFavorite, deleteTask, editTask } = useContext(TaskContext);
  const fonts = useFont();
  const { task } = route.params || {}; 

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [date, setDate] = useState(task?.date || '');

  const handleSave = () => {
    if (task?.id) {
      editTask(task.id, title, description, date); 
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (task?.id) {
      deleteTask(task.id);
      navigation.navigate('Home');
    }
  };

  const handleToggleFavorite = () => {
    if (task?.id) {
      toggleFavorite(task.id); 
      if (task.isFavorite) {
        navigation.navigate('Home');
      }
    }
  };

  return (
    <ImageBackground 
      source={require('../../assets/bg.png')}
      style={{ flex: 1, alignItems: 'center', backgroundColor: '#13caf4' }}
    >
      <SafeAreaView style={styles.container}>
        <Header 
          show={true}
          title={'detalled'} 
          isFavorite={task?.isFavorite || false}
          icon={'favorite'}
          favoriteButton={{ onPress: handleToggleFavorite }}
          deleteButton={{ onPress: handleDelete }}
          editButton={{ 
            onPress: () => setIsEditing(true),
            onSave: handleSave 
          }}
        />
        <View style={styles.wrapper}>
          <ScrollView contentContainerStyle={styles.scrollContent}>
            {isEditing ? (
              <>
                <TextInput
                  style={[styles.titleInput, { fontFamily: fonts.bold }]}
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Enter title"
                  placeholderTextColor="rgba(255, 255, 255, 0.7)"
                />
                <TextInput
                  style={[styles.dateInput, { fontFamily: fonts.regular }]}
                  value={date}
                  onChangeText={setDate}
                  placeholder="Enter date"
                  placeholderTextColor="rgba(255, 255, 255, 0.7)"
                />
                <TextInput
                  style={[styles.descriptionInput, { fontFamily: fonts.regular }]}
                  value={description}
                  onChangeText={setDescription}
                  placeholder="Enter description"
                  placeholderTextColor="rgba(255, 255, 255, 0.7)"
                  multiline
                  textAlignVertical="top"
                />
              </>
            ) : (
              <>
                <Text style={[styles.title, { fontFamily: fonts.bold }]}>
                  {title || 'No title'}
                </Text>
                <Text style={[styles.date, { fontFamily: fonts.regular }]}>
                  {date || 'No date'}
                </Text>
                <Text style={[styles.description, { fontFamily: fonts.regular }]}>
                  {description || 'No description'}
                </Text>
              </>
            )}
          </ScrollView>
        </View>
      </SafeAreaView>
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
  wrapper: {
    flex: 1,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 10,
    marginTop: 20,
    marginBottom: 20,
  },
  scrollContent: {
    padding: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  date: {
    fontSize: 12,
    color: '#fff',
    marginBottom: 10,
  },
  description: {
    fontSize: 20,
    color: '#000',
    lineHeight: 24,
  },
  titleInput: {
    width: '100%',
    fontSize: 24,
    color: '#fff',
    marginBottom: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)', 
    padding: 10,
    borderRadius: 5,
  },
  dateInput: {
    width: '100%',
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 10,
    borderRadius: 5,
  },
  descriptionInput: {
    width: '100%',
    fontSize: 18,
    color: '#fff',
    lineHeight: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 10,
    borderRadius: 5,
    minHeight: 100, 
  },
});

export default DetailedTaskScreen;