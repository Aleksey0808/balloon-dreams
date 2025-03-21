import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
const { width, height } = Dimensions.get('window');
import { useFont } from '../context/FontContext';
import globalStyles from '../utils/styles';
import { SafeAreaView } from 'react-native-safe-area-context';

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      title: 'Make your dreams and ideas come true!',
      text: 'Keep your dreams, brilliant ideas, and important tasks in one place.\nStart your daily journey to inspiration and organization!',
      image: require('../../assets/welcome/welcome1.png'),
    },
    {
      title: 'Dreams, ideas and tasks - everything on the shelves!',
      text: 'Easily organize your notes:\n- Dreams for inspiration.\n- Ideas for creativity.\n- Tasks for important things.',
      image: require('../../assets/welcome/welcome2.png'),
    },
    {
      title: 'Save what\'s important forever!',
      text: 'Mark notes as Favorites and quickly return to your most valuable ideas.\nBuild your own library of inspiration.',
      image: require('../../assets/welcome/welcome3.png'),
    },
  ];

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
    
      <ImageBackground source={require('../../assets/bg.png')} style={styles.contentContainer}>
        <SafeAreaView style={{ flex: 1 }}>
        <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
          <Image source={stepsData[step].image} style={styles.welcomeImage} />
          <View style={styles.wrapperText}>
            <Text style={[globalStyles.title, { fontFamily: fonts.medium }]}>
              {stepsData[step].title}
            </Text>
            <Text style={[globalStyles.text, { fontFamily: fonts.regular }]}>
              {stepsData[step].text}
            </Text>
          </View>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.buttonText}>{step >= 2 ? 'Start' : 'Next'}</Text>
          </TouchableOpacity>
        </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    backgroundColor: '#13caf4', 
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: width * 0.04,
    paddingBottom: 20, 
  },
  welcomeImage: {
    marginTop: 60,
    resizeMode: 'contain',
    width: width * 0.8, 
    height: height * 0.4, 
  },
  wrapperText: {
    gap: 20,
    alignItems: 'flex-start',
    paddingHorizontal: 10,
    marginTop: 20,
  },
  nextButton: {
    backgroundColor: '#FF015F',
    width: width * 0.25,
    height: width * 0.10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: width * 0.075,
    marginTop: 40,
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});