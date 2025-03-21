import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const Header = ({ 
  title, 
  icon, 
  favoriteButton, 
  deleteButton, 
  editButton, 
  onPress,
  isFavorite,
  show
}) => {
  const navigation = useNavigation();
  const fonts = useFont();
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
    if (editButton?.onPress) editButton.onPress();
  };

  const handleSave = () => {
    setIsEditing(false);
    if (editButton?.onSave) editButton.onSave(); 
    else if (onPress) onPress();
  };
  
  const getIconSource = () => {
    if (icon === 'favorite') {
      return require('../../assets/header/iconFavorite.png');
    } else if (icon === 'create') {
      return require('../../assets/header/create.png');
    } else if (icon === 'settings') {
      return require('../../assets/header/settings.png');
    } else {
      return isFavorite 
        ? require('../../assets/header/create.png') 
        : require('../../assets/header/iconFavorite.png');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Image 
            source={require('../../assets/header/back.png')}
            style={styles.buttonIcon}
          />
        </TouchableOpacity>
        {show ?
        null
        :
        <>
          <Text style={[styles.title, { fontFamily: fonts.regular }]}>{title}</Text>
          <Image 
            source={getIconSource()}
            style={styles.buttonIcon}
          />
        </>
        }
        
      </View>

      <View style={styles.actions}>        
        {editButton && (
          isEditing ? (
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.buttonText}>Save</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleEdit} style={styles.actionButton}>
              <Image 
                source={require('../../assets/header/edit.png')}
                style={styles.buttonIcon}
              />
            </TouchableOpacity>
          )
        )}

        {favoriteButton && (
          <TouchableOpacity onPress={favoriteButton.onPress} style={styles.actionButton}>
            <Image 
              source={getIconSource()}
              style={styles.buttonIcon}
            />
          </TouchableOpacity>
        )}
        
        {deleteButton && (
          <TouchableOpacity onPress={deleteButton.onPress} style={styles.actionButton}>
            <Image 
              source={require('../../assets/header/delete.png')}
              style={styles.buttonIcon}
            />
          </TouchableOpacity>
        )}

        {!editButton && !favoriteButton && !deleteButton && onPress && (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 10,
  },
  title: { 
    marginRight: 10,
    fontSize: 22, 
    fontWeight: 'bold',
    color: '#fff',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButton: {
    padding: 10,
  },
  buttonIcon: {

  },
  saveButton: {
    backgroundColor: '#FF015F',
    width: 85,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 60,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default Header;