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
  ScrollView
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TaskContext } from '../context/TaskProvider'; 
import Header from '../components/Header';

const { width, height } = Dimensions.get('window');

const FavoritesScreen = ({ navigation }) => {
  const { tasks, toggleFavorite, favorites } = useContext(TaskContext); 
  const fonts = useFont();

  const favoriteTasks = tasks.filter(item => favorites.includes(item.id));
  const leftColumnTasks = favoriteTasks.filter((_, index) => index % 2 === 0);
  const rightColumnTasks = favoriteTasks.filter((_, index) => index % 2 !== 0);

  const colors = ['#FED5DB', '#D0D4F9', '#F9E4D0']; 

  const getRandomColor = () => colors[Math.floor(Math.random() * colors.length)];

  const isFavorites = (item) => {
    toggleFavorite(item.id);
  };

  const renderTask = ({ item, index }) => {
    return(
    <TouchableOpacity 
    onPress={() => navigation.navigate('DetailedTask', { task: item })}
      style={[
        styles.taskCard, 
        { 
          backgroundColor: getRandomColor(),
        }
      ]}
    >
      <Text style={styles.taskTitle}>{item.title}</Text>
      <Text 
        style={styles.taskDescription} 
        numberOfLines={item.description.length >= 500 ? 3 : 5} 
      >
        {item.description}
      </Text>
      <Text style={styles.taskDate}>{item.date}</Text>
      <TouchableOpacity 
        onPress={() => isFavorites(item)}
        style={styles.favoriteIcon}
      >
        <Image 
          source={item.isFavorite 
            ? require('../../assets/elements/isFavorite.png') 
            : require('../../assets/elements/favorite.png')} 
          style={styles.icon}
        />
      </TouchableOpacity>
    </TouchableOpacity>
    )};

  return (
    <ImageBackground 
      source={require('../../assets/bg.png')}
      style={{ flex: 1, alignItems: 'center', backgroundColor: '#13caf4' }}
    >
      <SafeAreaView style={styles.container}>
        <Header 
          title={'Favorite'} 
          isFavorite={true}
          icon={'favorite'}
        />
        {favoriteTasks.length > 0 ? (
         <ScrollView 
         contentContainerStyle={styles.taskList}
         showsVerticalScrollIndicator={false}
         >
         <View style={styles.columnsContainer}>
           <View style={[styles.column, { marginRight: 10 }]}>
              {leftColumnTasks.map((item, index) => (
              <View key={item.id}>
                {renderTask({ item, index })}
              </View>
            ))}
           </View>
           <View style={styles.column}>
             {rightColumnTasks.map((item, index) => (
              <View key={item.id}>
                {renderTask({ item, index })}
              </View>
            ))}
           </View>
         </View>
       </ScrollView>
        ) : (
          <View style={styles.notesContainer}>
            <Text style={styles.placeholderText}>
              No favorite tasks yet!
            </Text>
          </View>
        )}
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
  notesContainer: {
    flex: 1,
    marginTop: 80,
  },
  placeholderText: {
    color: '#E90459',
    fontSize: 32,
    textAlign: 'center',
  },
  taskList: {
    width: '90%',
    paddingTop: 20,
  },
  columnsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 5, 
    marginBottom: 20,
  },
  column: {
    width: (width * 0.9 - 20) / 2,
  },
  taskCard: {
    padding: 15,
    borderRadius: 10,
    width: (width * 0.9 - 20) / 2,
    position: 'relative',
    marginVertical: 6, 
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  taskDescription: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    lineHeight: 20,
  },
  taskDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
  favoriteIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  icon: {
    // width: 20,
    // height: 20,
  },
});

export default FavoritesScreen;