import { router } from 'expo-router'
import React, { useState } from 'react'
import { Dimensions, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import chart from "../assets/Chart.png"
import invoice from "../assets/Invoice.png"
import store from "../assets/Store.png"
import tailor1 from "../assets/Tailor1.png"
import tailor2 from "../assets/Tailor2.png"

const { width } = Dimensions.get('window')

// type Props = NativeStackScreenProps<AppStackParamList, 'Onboarding'>


const OnboardingData = [
  {
    id: '1',
    icon: tailor2,
    title: 'Manage customers measurements and informations',
    description: ' Take clients measurements and store their information securely for easy access.',
  },
  {
    id: '2',
    icon: invoice,
    title: 'Invoice Creation Made Easy',
    description: 'Generate and share invoice to customers and clients containing the price and lists of their orders.',
  },
  {
    id: '3',
    icon: chart,
    title: 'View standard size charts for different body types',
    description: 'Access a variety of size charts to ensure accurate fittings for all body types.',
  },
  {
    id: '4',
    icon: store,
    title: 'Manage Your Store',
    description: 'Save designs and style ideas in store for easy reference and inspiration.',
  },
  {
    id: '5',
    icon: tailor1,
    title: 'Save customer transaction details',
    description: 'Avoid losing track of customer transactions by saving all details in one place.',
  },
]
console.log(OnboardingData.length, "Onboarding Data Length")

function Onboarding() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const data = OnboardingData[currentIndex]
  const isLast = currentIndex === OnboardingData.length - 1
  console.log(currentIndex, "Current Index")

  const handleNext = () => {
     if (isLast) {
      router.push('../signup') // Navigate to signUp Screen on last slide
    } else {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <View style={styles.content}>
        <Image source={data.icon} style={styles.icon} resizeMode="contain" />
        <Text style={styles.title}>{data.title}</Text>
        <Text style={styles.description}>{data.description}</Text>
        <View style={styles.pagination}>
          {OnboardingData.map((_, idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                idx === currentIndex && styles.activeDot
              ]}
            />
          ))}
        </View>
        <View style={styles.buttonRow}>
          {currentIndex !== 0 && (
            <TouchableOpacity
              style={[styles.button, styles.prevButton]}
              onPress={handlePrev}
              activeOpacity={0.7}
            >
              <Text style={[styles.buttonText, styles.prevButtonText]}>Previous</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.button, styles.nextButton]}
            onPress={handleNext}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>{isLast? " Get started" : "Next"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  icon: {
    width: width * 0.5,
    height: width * 0.5,
    marginBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#417BEB',
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#B0B0B0',
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 10,
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#417BEB',
    width: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  prevButton: {
    backgroundColor: '#F0F0F0',
  },
  nextButton: {
    backgroundColor: '#417BEB',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  prevButtonText: {
    color: '#222',
  },
})

export default Onboarding