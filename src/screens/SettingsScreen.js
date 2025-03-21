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
  Linking
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TaskContext } from '../context/TaskProvider'; 
import Header from '../components/Header';

const { width, height } = Dimensions.get('window');

const SettingsScreen = ({ navigation, route }) => {
  const fonts = useFont();

  const handlePrivacyPolicy = () => {
    Linking.openURL('https://jsflowzz.top/balloondreams-policy');
  };

  const handleTermsOfUse = () => {
    Linking.openURL('https://jsflowzz.top/balloondreams-terms');
  };

  return (
    <ImageBackground 
      source={require('../../assets/bg.png')}
      style={{ flex: 1, alignItems: 'center', backgroundColor: '#13caf4' }}
    >
      <SafeAreaView style={styles.container}>
        <Header 
          title={'Settings'} 
          icon={'settings'}
          isFavorite={false}
        />
        <View style={styles.wrapper}>
          <TouchableOpacity
          style={styles.privacy}
          onPress={handlePrivacyPolicy}>
          <Text style={styles.textPrivacy}>Privacy Policy</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.privacy}
          onPress={handlePrivacyPolicy}>
          <Text style={styles.textPrivacy}>Terms Of Use</Text>
        </TouchableOpacity>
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
    marginTop: 80,
    gap: 20,
  },
  privacy: {

  },
  textPrivacy: {
    textDecorationLine: 'underline',
    color : '#FB8500',
    fontSize: 20,
  },
});

export default SettingsScreen;