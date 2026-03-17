export type RouterStackParamList ={
    onboarding: undefined;
    login: undefined;
    signup: undefined;
    home: undefined;
    forgetPassword:undefined;
}

declare global{
    namespace ExpoRouter{
        interface RootParamList extends RouterStackParamList{}
    }
}