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
import ModalCategoryPicker from '../components/ModalCategoryPicker';

const { width, height } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { tasks, toggleFavorite, favorites, deleteTask, moveTask } = useContext(TaskContext); 
  const fonts = useFont();
  const [selectedCategory, setSelectedCategory] = useState('1');
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedTasks, setSelectedTasks] = useState([]); 
  const [modalVisible, setModalVisible] = useState(false); 

  const categories = [
    { id: '1', title: 'Dreams', icon: require('../../assets/elements/dreams.png') },
    { id: '2', title: 'Ideas', icon: require('../../assets/elements/ideas.png') },
    { id: '3', title: 'Tasks', icon: require('../../assets/elements/tasks.png') },
  ];

  const colors = ['#FED5DB', '#D0D4F9', '#F9E4D0']; 

  const filteredTasks = selectedCategory 
    ? tasks.filter(task => task.status.toLowerCase() === categories.find(cat => cat.id === selectedCategory)?.title.toLowerCase()) 
    : [];

    const toggleTaskSelection = (taskId) => {
      setSelectedTasks(prev => 
        prev.includes(taskId) 
          ? prev.filter(id => id !== taskId) 
          : [...prev, taskId]
      );
    };
  
    const selectAllTasks = () => {
      const allTaskIds = filteredTasks.map(task => task.id);
      const allSelected = allTaskIds.every(id => selectedTasks.includes(id)); 
      
      if (allSelected) {
        setSelectedTasks([]);
      } else {
        setSelectedTasks(allTaskIds); 
      }
    };
  
    const handleDeleteSelected = () => {
      deleteTask(selectedTasks)
      setSelectedTasks([]);
      setIsSelectionMode(false);
    };
  
    const handleMoveSelected = (newStatus) => {
      moveTask(selectedTasks, newStatus.toLowerCase());
      setSelectedTasks([]);
      setModalVisible(false);
      setIsSelectionMode(false);
    };
  const getRandomColor = () => colors[Math.floor(Math.random() * colors.length)];

  const isFavorites = (item) => {
    toggleFavorite(item.id)
  }

  const leftColumnTasks = filteredTasks.filter((_, index) => index % 2 === 0);
  const rightColumnTasks = filteredTasks.filter((_, index) => index % 2 !== 0);

  const renderTask = ({ item, index }) => (
    <TouchableOpacity 
    onPress={() => navigation.navigate('DetailedTask', { task: item })}
    onLongPress={() => {
      setIsSelectionMode(true);
      toggleTaskSelection(item.id);
    }}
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
      numberOfLines={item.description.length >= 200 ? 3 : 5} 
    >
      {item.description}
    </Text>
      <Text style={styles.taskDate}>{item.date}</Text>
      <TouchableOpacity 
      onPress={() => isFavorites(item)}
      style={styles.favoriteIcon}>
        <Image 
          source={item.isFavorite 
            ? require('../../assets/elements/isFavorite.png') 
            : require('../../assets/elements/favorite.png')} 
          style={styles.icon}
        />
      </TouchableOpacity>
      {isSelectionMode && (
        <TouchableOpacity 
        style={styles.checkIcon}
        onPress={() => toggleTaskSelection(item.id)}
        >
          <Image 
            source={selectedTasks.includes(item.id) 
              ? require('../../assets/elements/isCheckbox.png') 
              : require('../../assets/elements/checkbox.png')} 
            style={styles.icon}
          />
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  return (
    <ImageBackground 
      source={require('../../assets/bg.png')}
      style={{ flex: 1, alignItems: 'center', backgroundColor: '#13caf4' }}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          {isSelectionMode ? (
            <View style={styles.wrapperHeader}>
              <TouchableOpacity style={styles.headerButton} onPress={() => setIsSelectionMode(false)}>
                <Image 
                source={require('../../assets/elements/close.png')} 
                style={styles.headerIcon}
              />
              </TouchableOpacity>
              <Text style={styles.selected}>Selected {selectedTasks.length}</Text>
              <TouchableOpacity style={styles.headerButton} onPress={selectAllTasks}>
                <Image 
                  source={require('../../assets/elements/all.png')} 
                  style={styles.headerIcon}
                />
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Settings')}>
                <Image source={require('../../assets/elements/settings.png')} style={styles.headerIcon} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.headerButton} onPress={() => navigation.navigate('Favorites')}>
                <Image source={require('../../assets/elements/like.png')} style={styles.headerIcon} />
              </TouchableOpacity>
            </>
          )}
        </View>

        <View style={styles.categoriesContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Image 
                source={category.icon}
                style={styles.categoryIcon}
              />
              <Text style={styles.categoryText}>{category.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {selectedCategory && filteredTasks.length > 0 ? (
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
              Let's fill this screen with your dreams and ideas!
            </Text>
          </View>
        )}

        {isSelectionMode && (
          <View style={styles.bottomActions}>
            <TouchableOpacity style={styles.actionButton} onPress={handleDeleteSelected}>
              <Image source={require('../../assets/elements/delete.png')} style={styles.actionIcon} />
              <Text style={styles.actionText}>Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={() => setModalVisible(true)}>
              <Image source={require('../../assets/elements/move.png')} style={styles.actionIcon} />
              <Text style={styles.actionText}>Move to</Text>
            </TouchableOpacity>
          </View>
        )}

        <ModalCategoryPicker
          visible={modalVisible}
          onClose={() => setModalVisible(false)}
          onSelectCategory={handleMoveSelected}
          currentCategory={selectedCategory ? categories.find(cat => cat.id === selectedCategory).title : null}
        />

        {!isSelectionMode ? (
        selectedCategory && filteredTasks.length > 0 ? (
          <TouchableOpacity
            style={styles.smallAddButton}
            onPress={() => navigation.navigate('AddTask')}
          >
            <Image 
              source={require('../../assets/elements/addButton.png')}
              style={styles.smallButtonIcon}
            />
          </TouchableOpacity>
        ) : (
          <View style={styles.bottomWrapper}>
            <Text style={styles.textAddButton}>Click the button to get started</Text>
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => navigation.navigate('AddTask')}
            >
              <Image 
                source={require('../../assets/elements/addButton.png')}
                style={styles.buttonIcon}
              />
            </TouchableOpacity>
          </View>
        )
        ): null}
      {!isSelectionMode ? (
        selectedCategory && filteredTasks.length > 0 ? (
          <Image 
            source={require('../../assets/elements/line.png')}
            style={styles.smallLine}
          />
        ) : (
          <Image 
            source={require('../../assets/elements/line.png')}
            style={styles.line}
          />
        )
      ) : null}
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({  
  container: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  wrapperHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerButton: {
    padding: 10,
  },
  selected: {
    color: '#fff',
    fontSize: 20,
  },
  headerIcon: {
    // width: 24,
    // height: 24,
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '90%',
    marginTop: 20,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 12,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: width * 0.28,
  },
  categoryButtonActive: {
    backgroundColor: '#FB8500', 
  },
  categoryIcon: {
    // width: 40,
    // height: 40,
    // marginBottom: 5,
  },
  categoryText: {
    color: '#fff',
    fontSize: 16,
  },
  notesContainer: {
    flex: 1,
    marginTop: 80,
  },
  placeholderText: {
    color: '#E90459',
    fontSize: 32,
    textAlign: 'center',
    fontWeight: 700,
  },
  bottomWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 60,
  },
  textAddButton: {
    color: '#023047BA',
    fontSize: 20,
    marginBottom: 20,
  },
  addButton: {
    zIndex: 999,
  },
  buttonIcon: {

  },
  smallAddButton: {
    position: 'absolute',
    bottom: 80,
    right: 30,
    zIndex: 999,
  },
  smallButtonIcon: {
    width: 60,
    height: 60,
  },
  line: {
    position: 'absolute',
    bottom: 0,
    right: '20%',
  },
  smallLine: {
    position: 'absolute',
    bottom: 20,
    right: 0,
    height: 90,
    width: 40,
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
    alignSelf: 'flex-start', 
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
  checkIcon: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '60%',
    position: 'absolute',
    bottom: 20,
    zIndex: 2000,
  },
  actionButton: {
    justifyContent: 'cenetr',
    alignItems: 'center',
    padding: 10,
    gap: 4,
  },
  actionText: {
    color: '#FB8500',
    fontSize: 12,
  },
  actionIcon: {
    width: 30,
    height: 30,
  },
  selectAllText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default HomeScreen;