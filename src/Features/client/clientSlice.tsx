import { createSlice, nanoid, PayloadAction } from "@reduxjs/toolkit";
import { format } from 'date-fns';

type MeasurementPayload = {
  id: string;
  date: string;
  clientName: string;
  phoneNumber: string;
  gender: string;
  image: string | null;
  additionalMeasurementInfo: string;
  womenMeasurement: any;
  menMeasurement: any;
};

const initialState:MeasurementPayload[] = []

const clientSlice = createSlice({
    name: "clientInfo",
    initialState,
    reducers :{
        AddMeasurement: {
            reducer(state, action: PayloadAction<MeasurementPayload>){
                state.push(action.payload);
            },
            prepare(clientName: string, 
                phoneNumber: string, 
                image : string | null, 
                gender:string,
                womenMeasurement:any, 
                menMeasurement:any,
                additionalMeasurementInfo:string
            ):{ payload: MeasurementPayload } {  
                return{
                    payload: {
                        id:nanoid(),
                        date: format(new Date(), "dd-MM-yyyy"),
                        clientName,
                        phoneNumber,
                        image,
                        gender,
                        additionalMeasurementInfo,
                        womenMeasurement,
                        menMeasurement
                    }
                }
            }
        },
        deleteClient(state, action: PayloadAction<string>) {
            return state.filter(client => client.id !== action.payload);
        }
    }
})
// selecting a single client by ID
export const selectClientById = (state:any, clientId:string) => 
    state.clientMeasurements.find((client:MeasurementPayload) => client.id === clientId);

// selecting all clients
export const selectAllClientInfo = ((state:any) => state.clientMeasurements)

// exporting actions and reducer
export const {AddMeasurement, deleteClient} = clientSlice.actions;
export default clientSlice.reducer;