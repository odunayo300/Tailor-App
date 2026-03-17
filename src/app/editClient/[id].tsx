import Header from "@/src/component/Header";
import { selectClientById } from "@/src/Features/client/clientSlice";
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, KeyboardAvoidingView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";

export default function EditClientPage() {

      const [image, setImage] = useState<string | null>(null);
      const [showGenderOption, setShowGenderOption] = useState(false)
      const [clientName, setClientName] = useState('');
      const [phoneNumber, setPhoneNumber] = useState('');
      const [gender, setGender] = useState('');
      const [menMeasurement, setMenMeasurement] = useState({});
      const [womenMeasurement, setWomenMeasurement] = useState({});
      const [additionalMeasurementInfo, setAdditionalMeasurementInfo] = useState('')
      const[errorMessage,setErrorMessage] = useState({
          contactMessageError:'',
          clientNameMessageError:''
        });

      const { id } = useLocalSearchParams<{ id: string }>();

   const clientInfoToEdit = useSelector((state) => selectClientById(state, id as string))


  //  prefill measurement data into input require useEffect

    useEffect(() => {
      if (clientInfoToEdit) {
        setImage(clientInfoToEdit.image || null);
        setClientName(clientInfoToEdit.clientName || '');
        setPhoneNumber(clientInfoToEdit.phoneNumber || '');
        setGender(clientInfoToEdit.gender || '');
        setMenMeasurement(clientInfoToEdit.menMeasurement || {});
        setWomenMeasurement(clientInfoToEdit.womenMeasurement || {});
        setAdditionalMeasurementInfo(clientInfoToEdit.additionalMeasurementInfo || '')
      }
    },[clientInfoToEdit])

    // process in which clientInfoToEdit is null, displaying loading status as loading till useEffect is done
    if (!clientInfoToEdit) {
    return (
      <SafeAreaView>
        <Text style = {{flex:1, justifyContent : "center", alignItems:"center"}}>Loading....</Text>
      </SafeAreaView>
    );
  }
  // update Measurement Value
  const updateMeasurement = (type: "Male" | "Female", key:string, value:string) =>{
    if(type === "Male"){
      setMenMeasurement((prev) => ({...prev, [key]: value}))
    }else{
      setWomenMeasurement((prev) => ({...prev, [key]: value}))
    }
  }

  return (
    <KeyboardAvoidingView>
      <Header />
      <Text style = {styles.editText}>Edit Client Measurement</Text>
      
      {/* image section */}
       
      <View style = {styles.imageContainer}>
          {image ? (
            <Image
              source={{uri:image}}
              style = {styles.image}
            />) : (
              <View
                style = {styles.placeholder}
              >
                <Ionicons 
                  name='camera'
                  size={40}
                  color = "#417BEB"
                />
                <Text style = {styles.uploadText}>Edit Client Photo</Text>
              </View>
          )}
               
       
          {/* quick actions */}
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
            <TouchableOpacity 
               style={styles.imageAction}
              //  onPress={handlePickImage}
            >
              <Text style={{ color: '#417BEB' }}>Choose from gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity
               style={styles.imageAction} 
              // onPress={handleTakePhoto}
             >
              <Text style={{ color: '#417BEB' }}>Camera</Text>
            </TouchableOpacity>
          </View>
      </View>

      {/* client Info */}

    <View style={styles.clientInfoContainer}>
      <TextInput
        placeholder = {clientName? clientName : " Edit Client Name"}
        style = {styles.input}
        value={clientName}
        onChangeText={(text) => {
          setClientName(text); // update controlled value
          // clear error when user types
          if (text) {
            setErrorMessage((prev) => ({ ...prev, clientNameMessageError: '' }));
          } else {
            setErrorMessage((prev) => ({ ...prev, clientNameMessageError: 'client Name can not be blank' }));
          }
        }}
      />

      {/* error message when clientname is empty */}
      {errorMessage.clientNameMessageError && (
        <Text style={{color:'red', marginBottom:10}}>{errorMessage.clientNameMessageError}</Text>
      )}

      {/* client Phone number */}
      <View style = {styles.phoneInputContainer}>
        <TextInput
          placeholder={phoneNumber ? phoneNumber : " Edit Phone Number"}
          style = {styles.phoneInput}
          keyboardType="phone-pad"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
        />
        <TouchableOpacity 
          // onPress={pickPhoneNumber} 
          accessibilityLabel="Pick phone number from contacts"
        >
          <Ionicons name="person-circle-outline" 
          size={22} 
          color={"#417BEB"}
          />
        </TouchableOpacity>
      </View>
        {/* error message when contact permission is denied */}
        {errorMessage.contactMessageError && (
          <Text style={{color:'red', marginBottom:10}}>{errorMessage.contactMessageError}</Text>
        )}

        {/* client gender */}
        <TouchableOpacity
          style = {styles.dropdown}
          onPress={() =>
            setShowGenderOption(!showGenderOption)
          }
        >
          <Text style = {{color: gender? " #000" : "#aaa"}}>
            {gender}
          </Text>
          <Ionicons
            name = {showGenderOption? "chevron-up":"chevron-down"}
            size={20}
            color={"#417BEB"}
          />
        </TouchableOpacity>

        {showGenderOption && (
          <View style = {styles.dropdownoptions}>
            {["Male", "Female"].map((option) => (
              <TouchableOpacity
                key={option}
                style ={styles.option}
                onPress={() => {
                  setGender(option)
                  setShowGenderOption(false)
                }}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View> 
        )}
    </View>
        {/* measurment heading */}
      <Text>
        {gender === "Male"? "Men's Measurement":"Women's Measurement"}
      </Text>
        {/* Measurement Data */}
      <View>
        {Object.entries(gender === "Male"? menMeasurement: womenMeasurement).map(([key, value]) => (
          <View key={key}>
            <Text>{key.replace(/([A-Z])/g, "$1")}</Text>
            <TextInput
              value={String(value)}
              onChangeText ={(text) => {updateMeasurement(gender as "Male" | "Female", key, text)}}
              placeholder={`Enter ${key}`}
            />
          </View>
        ))}
      </View>
       {/* Additional measurement info textarea */}
        <View style={styles.additionalInfoSection}>
          <Text style={styles.additionalInfoLabel}>Additional measurement info</Text>
          <TextInput
            style={styles.textArea}
            placeholder="Add notes, special requests, posture or reference details..."
            value={additionalMeasurementInfo}
            onChangeText={setAdditionalMeasurementInfo}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            returnKeyType="default"
          />
        </View>
        
        <TouchableOpacity
          style = {styles.button}
          // onPress={saveChange}
        >
            <Text style = {styles.buttonText}>Save chnage</Text>
        </TouchableOpacity>
  </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  editText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
   imageContainer:{
    alignItems: 'center',
    marginTop:20,
  },
  placeholder:{
    width:140,
    height:140,
    backgroundColor:"#E9EEF3",
    borderRadius:100,
    justifyContent:'center',
    alignItems:'center',
  },
  image:{
    width:140,
    height:140,
    borderRadius:100,
  },
  uploadText:{
    marginTop:5,
    color:"#417BEB",
    fontSize:14
  },
   imageAction: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E6E9EE',
  },
  clientInfoContainer:{
    marginTop : 25,
    paddingHorizontal:25,
  },
  phoneInputContainer:{
    flexDirection:'row',
    alignItems:'center',
    borderWidth:1,
    borderColor:'#D0D7DE',
    borderRadius:10,
    backgroundColor:'#fff',
    paddingHorizontal:12,
    marginBottom:15,
  },
  input:{
    borderWidth:1,
    borderColor:'#D0D7DE',
    backgroundColor:'#fff',
    padding:12,
    borderRadius:10,
    marginBottom:15,
  },
  phoneInput:{
    flex:1,
    paddingVertical:12,
  },
   dropdown:{
    borderWidth:1,
    borderColor:'#D0D7DE',
    backgroundColor:'#fff',
    padding:12,
    borderRadius:10,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center',
    marginBottom:15,
  },
  dropdownoptions:{
    backgroundColor:'#fff',
    borderRadius:10,
    marginTop:5,
    borderWidth:1,
    borderColor:'#D0D7DE',
  },
  option:{
    padding:12,
  },
  optionText:{
    fontSize:16,
  },
  additionalInfoSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  additionalInfoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0F1724',
    marginBottom: 8,
  },
  textArea: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#E6E9EE',
    borderRadius: 10,
    padding: 12,
    minHeight: 100,
    color: '#111827',
    fontSize: 15,
  },
   button:{
    padding:10,
    marginHorizontal:20,
    borderRadius:8,
    alignItems:'center',
    justifyContent:'center',
    backgroundColor:'#417BEB',
    position:'absolute',
    bottom:10,
    left:20,
    right:20,
    marginBottom:30,
    elevation:3,
  },
  buttonText:{
    color:'#fff',
    fontSize:16,
    fontWeight:'600',
  }
})