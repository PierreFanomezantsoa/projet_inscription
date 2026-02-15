import { SET_USER_TOKEN_DATA_MUTATION, SIGNUP_ACTION } from "@/store/storeconstants";
import axios from "axios";
export default{
 async   [SIGNUP_ACTION](context, payload){
     try{
        let postData={
            pseudo:payload.pseudo,
            mot_passe:payload.mot_passe,
        }
   let resp =   await  axios.post(`http://localhost:3000/securite/${payload.pseudo}/edit`,postData);
   console.log(resp);
    if(resp.status === 200){
        context.commit(SET_USER_TOKEN_DATA_MUTATION, {
            pseudo:resp.data.pseudo,
            mot_passe:resp.data.mot_passe,
        })
    }

    }catch(e){
        console.log('Voici cette erreur', e);
    }
    }
} 