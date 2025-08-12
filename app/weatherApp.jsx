import { View, Text, Alert, StyleSheet, TextInput, SafeAreaView, StatusBar, ActivityIndicator } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import styles from './styles'
import { ImageBackground } from 'expo-image'
import BGimage from '../assets/images/imageBG2.png'
import axios from 'axios'
import { useFocusEffect } from '@react-navigation/native'
import * as Location from 'expo-location'
import Geocoding from 'react-native-geocoding'

export default function weatherApp() {

  // const [location, setLocation] = useState();
  const [input, setInput] = useState();
  // const [long, setLong] = useState("");
  // const [lat, setLat] = useState()
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState();

  const api = {
    key: '',
    baseUrl: 'https://api.openweathermap.org/data/2.5/'
  };

  const fetchDataHandler = useCallback( async (query) => {

    // console.log("Latitude", location.coords.latitude);
    // setLat(location.coords.latitude);
    // console.log("long",location.coords.longitude)
    // // setLong(location.coords.longitude);
    // console.log("running")

    // if (location.coords) {
    //   const { latitude, longitude } = coords;
    //   let response = await Location.reverseGeocodeAsync({
    //     latitude,
    //     longitude
    //   });

    //   for (let item of response) {
    //     let input = `${item.city}`;
    //     setLocation(input)
    //   }
    // }
    //   axios({
    //   method: 'GET',
    //   url: `https://api.openweathermap.org/data/2.5/weather?q=${input}&units=metric&appid=${api.key}`
    // })
    //   .then(res => {
    //     console.log(res.data);
    //     setData(res.data);
    //   })
    //   .catch(e => {
    //     console.log("Error", e)
    //   })
    const trimmedQuery = query ? String(query).trim() : '';
    if (trimmedQuery.includes(',')) {
            const [lat, lon] = trimmedQuery.split(',');
            url = `${api.baseUrl}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${api.key}`;
        } else {
            url = `${api.baseUrl}/weather?q=${trimmedQuery}&units=metric&appid=${api.key}`;
        }
    try {
      const response = await axios.get(url)
      setData(response.data);
      console.log("res...", response.data)
    } catch (e) {
      Alert.alert("Check with Spelling");
      console.error("Error fetching", e)
    } finally {
      setLoading(false);
    }
  }, [api.key, api.baseUrl])

  useEffect(() => {
    const initialLocation = async () => {
      try {
        setLoading(true);
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          Alert.alert("location access denied")
        }
        let location = await Location.getCurrentPositionAsync({});
        const { latitude, longitude } = location.coords;
        // let response = await Location.reverseGeocodeAsync({ latitude, longitude });
        const coordinates = `${latitude},${longitude}`;
        fetchDataHandler(coordinates);

        // if (response.length > 0) {
        //   const initialLocation = response[0].city;
        //   // setInput(initialLocation);
        //   fetchDataHandler(initialLocation);
        // }
      } catch (e) {
        console.error("Error fetching initialCity", e);
      } finally {
        setLoading(false);
      }
    }
    initialLocation();
  }, [fetchDataHandler])

  // const fetchDataHandler = useCallback(() => {
  //   setLoading(true);
  //   setInput('');
  //   axios({
  //     method: 'GET',
  //     url: `https://api.openweathermap.org/data/2.5/weather?q=${input}&units=metric&appid=${api.key}`
  //   })
  //     .then(res => {
  //       console.log(res.data);
  //       setData(res.data);
  //     })
  //     .catch(e => {
  //       console.log("Error", e)
  //     })
  //     .finally(() => setLoading(false))
  // }, [api.key, input])
  const dataHandler = () => {
    fetchDataHandler(input);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar hidden={false} StatusbarStyle='light-content' />
      <ImageBackground source={BGimage} blurRadius={5} style={styles.imageBackground}>
        <View style={styles.headerContent}>
          <Text style={styles.text}>Weather App</Text>
        </View>
        <View style={styles.inputContainer}>
          <TextInput placeholder='Enter city' onChangeText={text => setInput(text)}
            value={input}
            placeholderTextColor={'#fffefeff'}
            style={input ? styles.inputText : styles.placeholderInputContainer}
            onSubmitEditing={dataHandler} />
        </View>
        {loading && (
          <View>
            <ActivityIndicator size={'large'} color={'white'} style={{ marginTop: 50 }} /></View>
        )}
        {data && (
          <View style={styles.weatherContainer}>
            <Text style={styles.displayCity}>{`${data?.name} `}</Text>
            <Text style={styles.displayTemp}>{`${Math.round(data?.main?.temp)} °C`}</Text>
            <Text style={styles.displayFeelsLike}>{` Feels like ${Math.round(data?.main?.feels_like)} °C`}</Text>
          </View>)}
      </ImageBackground>
    </SafeAreaView>
  )
}